import { getVercelOidcToken } from '@vercel/functions/oidc';
import {
  BaseExternalAccountClient,
  ExternalAccountClient,
} from 'google-auth-library';
import { decodeJwt } from 'jose';

const GCP_PROJECT_NUMBER = process.env.GCP_PROJECT_NUMBER;
const GCP_SERVICE_ACCOUNT_EMAIL = process.env.GCP_SERVICE_ACCOUNT_EMAIL;
const GCP_WORKLOAD_IDENTITY_POOL_ID = process.env.GCP_WORKLOAD_IDENTITY_POOL_ID;
const GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID =
  process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID;

let gcpExternalAccountClient: BaseExternalAccountClient | null | undefined;

interface IdToken {
  token: string;
  expiresAt: number;
}
// service url: id token
const IdTokenCache: Record<string, IdToken> = {};
// Buffer time in seconds before token actually expires to refresh (2 minutes)
const TOKEN_REFRESH_BUFFER_SECONDS = 2 * 60;

async function getGcpIDTokenClient(serviceUrl: string) {
  // Initialize the external account client if not already done
  if (!gcpExternalAccountClient) {
    gcpExternalAccountClient = ExternalAccountClient.fromJSON({
      type: 'external_account',
      audience: `//iam.googleapis.com/projects/${GCP_PROJECT_NUMBER}/locations/global/workloadIdentityPools/${GCP_WORKLOAD_IDENTITY_POOL_ID}/providers/${GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID}`,
      subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
      token_url: 'https://sts.googleapis.com/v1/token',
      service_account_impersonation_url: `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${GCP_SERVICE_ACCOUNT_EMAIL}:generateAccessToken`,
      subject_token_supplier: {
        // Use the Vercel OIDC token as the subject token
        getSubjectToken: getVercelOidcToken,
      },
    });
  }
  if (!gcpExternalAccountClient) {
    throw new Error('Failed to create GCP external account client');
  }

  //clean up expired cached id tokens
  const currentTime = Math.floor(Date.now() / 1000);
  for (const [key, cachedToken] of Object.entries(IdTokenCache)) {
    if (cachedToken.expiresAt <= currentTime + TOKEN_REFRESH_BUFFER_SECONDS) {
      delete IdTokenCache[key];
    }
  }

  // Check if we have a valid cached token for this service URL
  let idToken = IdTokenCache[serviceUrl]?.token;
  // if no token, request a new one
  if (!idToken) {
    const { data } = await gcpExternalAccountClient.request<{
      token: string;
    }>({
      url: `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${GCP_SERVICE_ACCOUNT_EMAIL}:generateIdToken`,
      method: 'POST',
      data: {
        audience: serviceUrl,
        includeEmail: true,
      },
    });
    const expiry = decodeJwt(data.token).exp;
    if (!expiry) {
      throw new Error('token does not have an expiry');
    }
    // Cache the id token
    IdTokenCache[serviceUrl] = {
      token: data.token,
      expiresAt: expiry,
    };
    idToken = data.token;
  }

  return {
    fetch: async (
      input: string | URL | globalThis.Request,
      init?: RequestInit,
    ): Promise<Response> => {
      return fetch(input, {
        ...init,
        headers: {
          ...init?.headers,
          'X-Serverless-Authorization': `Bearer ${idToken}`,
        },
      });
    },
  };
}

function getLocalhostClient() {
  return {
    fetch: fetch,
  };
}

/**
 * Creates an authorized HTTP client that can be used to make requests to other
 * Google Cloud services.
 * @param serviceUrl The base URL of the Google Cloud Run service to call.
 * @returns An authorized fetch-like client.
 */
export async function getAuthenticatedClient(requestUrl: string) {
  const service = new URL(requestUrl);

  if (!service) {
    throw new Error('Invalid request URL');
  }

  // override to normal fetch client if on local development
  if (service.hostname === 'localhost') {
    return getLocalhostClient();
  }
  const idTokenClient = await getGcpIDTokenClient(service.origin);
  return idTokenClient;
}
