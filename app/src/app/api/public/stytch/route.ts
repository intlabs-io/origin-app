import { Webhook } from 'svix';

import { getGraphqlSdk } from '@/lib/graphql';
import getStytchClient from '@/lib/stytch/client';

/**
 * https://www.svix.com/event-types/us/org_2XtyUqbN4SKO3pqtd1Yp5eNLYas/
 */
interface StytchPayload {
  event_id: string;
  project_id: string;
  object_type:
    | 'member'
    | 'organization'
    | 'oidc_connection'
    | 'saml_connection';
  source: 'DASHBOARD' | 'DIRECT' | 'SCIM';
  action: string;
}
interface StytchPayloadMember extends StytchPayload {
  object_type: 'member';
  action:
    | 'CREATE'
    | 'UPDATE'
    | 'DELETE'
    | 'IMPERSONATE'
    | 'NEW_DEVICE_ATTRIBUTE';
  member: {
    member_id: string;
    organization_id: string;
  };
}
interface StytchPayloadOrganization extends StytchPayload {
  object_type: 'organization';
  action: 'CREATE' | 'UPDATE' | 'DELETE';
  organization: {
    organization_id: string;
  };
}

export async function POST(request: Request) {
  const client = getStytchClient();
  const wh = new Webhook(process.env.STYTCH_WEBHOOK_SECRET!);

  // will throw an error if the signature is invalid
  const payload = wh.verify(await request.text(), {
    'svix-id': request.headers.get('svix-id')!,
    'svix-timestamp': request.headers.get('svix-timestamp')!,
    'svix-signature': request.headers.get('svix-signature')!,
  }) as StytchPayloadMember | StytchPayloadOrganization;
  const { action, object_type } = payload;

  // Get access token for M2M client
  const tokenResponse = await client.m2m.token({
    client_id: process.env.STYTCH_M2M_CLIENT_ID!,
    client_secret: process.env.STYTCH_M2M_CLIENT_SECRET!,
  });

  if (!tokenResponse.access_token) {
    return new Response('Failed to get access token for M2M client', {
      status: 500,
    });
  }

  // Get GraphQL SDK with M2M client access token
  const graphqlSdk = getGraphqlSdk('nextjs', tokenResponse.access_token);

  if (object_type === 'member') {
    const {
      member: { member_id, organization_id },
    } = payload;
    const memberObject = await client.organizations.members.get({
      organization_id,
      member_id,
    });
    if (action === 'CREATE' || action === 'UPDATE') {
      await graphqlSdk.UpsertUserWithOrganization({
        userEmail: memberObject.member.email_address,
        userName: memberObject.member.name,
        userExternalAuthId: memberObject.member_id,
        organizationExternalAuthId: memberObject.organization.organization_id,
        organizationSlug: memberObject.organization.organization_slug,
        organizationName: memberObject.organization.organization_name,
      });
    } else if (action === 'DELETE') {
      // Unlink the user from the organization
      const unlinkedUser =
        await graphqlSdk.UnlinkUserFromOrganizationWithAuthId({
          userExternalAuthId: memberObject.member_id,
        });
      // If the user is not associated with any other organizations, delete the user
      if (
        unlinkedUser.delete_origin_user__organization?.returning[0].user
          .user__organizations_aggregate.aggregate?.count === 0
      ) {
        await graphqlSdk.DeleteUsers({
          userIds: [
            unlinkedUser.delete_origin_user__organization?.returning[0].user.id,
          ],
        });
      }
    }
  } else if (object_type === 'organization') {
    const {
      organization: { organization_id },
    } = payload;
    const organizationObject = await client.organizations.get({
      organization_id,
    });
    if (action === 'CREATE' || action === 'UPDATE') {
      await graphqlSdk.UpsertOrganization({
        organizationExternalAuthId:
          organizationObject.organization.organization_id,
        organizationSlug: organizationObject.organization.organization_slug,
        organizationName: organizationObject.organization.organization_name,
      });
    } else if (action === 'DELETE') {
      //get users only associated with the organization
      const users = await graphqlSdk.getUsersOnlyAssociatedWithOrganization({
        organizationExternalAuthId:
          organizationObject.organization.organization_id,
      });
      //delete the organization
      await graphqlSdk.DeleteOrganizationWithAuthId({
        organizationExternalAuthId:
          organizationObject.organization.organization_id,
      });
      //delete the users
      await graphqlSdk.DeleteUsers({
        userIds: users.origin_user.map((user) => user.id),
      });
    }
  }
  return new Response(null, { status: 204 });
}
