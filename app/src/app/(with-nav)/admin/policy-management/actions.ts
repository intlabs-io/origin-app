'use server';

import { z } from 'zod';

import { getBackendUserGraphqlSdk } from '@/lib/graphql';
import { extractPolicyFromPdf } from '@/lib/sensitiveAnalysis/policy/extractPolicyFromPdf';
import { extractPolicyFromUrl } from '@/lib/sensitiveAnalysis/policy/extractPolicyFromUrl';
import { fromErrorToFormState } from '@/lib/utils/fromErrorToFormState';
import googlePlaceIdToLocation from '@/lib/utils/googlePlaceIdToLocation';

import { Policy } from './types';

const PolicySchema = z.object({
  id: z.string(),
  type: z.string().optional(),
  name: z.string().min(3, { message: 'Name must be greater than 2' }),
  source: z.string().min(6, { message: 'Source must be greater than 5' }),
});

const CreatePolicySchema = PolicySchema.omit({ id: true });

export async function createPolicyFromScrape(data: Record<string, string>) {
  const validatedFields = CreatePolicySchema.safeParse({
    name: data.name as string,
    source: data.source as string,
    type: data.type as string,
  });

  // Return early if the form data is invalid
  if (!validatedFields.success) {
    return fromErrorToFormState(validatedFields.error);
  }

  // Validation
  if (!validatedFields.data.name?.trim()) {
    return fromErrorToFormState(new Error('Policy name is required'));
  }

  if (!validatedFields.data.source?.trim()) {
    return fromErrorToFormState(new Error('Policy source URL is required'));
  }

  // Basic URL validation
  try {
    const url = new URL(validatedFields.data.source);
    if (!['http:', 'https:'].includes(url.protocol)) {
      return fromErrorToFormState(new Error('Invalid URL format'));
    }
  } catch {
    return fromErrorToFormState(new Error('Error parsing URL'));
  }

  try {
    const sdk = await getBackendUserGraphqlSdk();

    // Create policy using GraphQL UpsertPolicy mutation
    const policy = await sdk.UpsertPolicy({
      policy: {
        name: validatedFields.data.name.trim(),
        source: validatedFields.data.source.trim(),
        documents: null,
        status: 'PENDING',
      },
    });

    if (!policy.insert_origin_policy_one?.id) {
      return fromErrorToFormState(
        new Error('Failed to create policy in database'),
      );
    }

    // Process URL extraction asynchronously (fire and forget)
    extractPolicyFromUrl(
      validatedFields.data.source.trim(),
      policy.insert_origin_policy_one.id,
    ).catch((error) => {
      console.error('Error extracting policy from URL:', error);
    });

    return {
      status: 'SUCCESS' as const,
      message: 'Policy created successfully',
      fieldErrors: {},
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Error creating policy from scrape:', error);
    return fromErrorToFormState(error);
  }
}

export async function createPolicyFromImport(formData: FormData) {
  const file = formData.get('file') as File;

  if (!file) {
    return fromErrorToFormState(new Error('No file provided'));
  }

  if (file.size === 0) {
    return fromErrorToFormState(new Error('File is empty'));
  }

  if (file.type !== 'application/pdf') {
    return fromErrorToFormState(new Error('Only PDF files are supported'));
  }

  try {
    const name = file.name.replace('.pdf', '');

    // Validation
    if (!name?.trim()) {
      return fromErrorToFormState(new Error('Policy name is required'));
    }

    const MAX_BYTES = 100 * 1024 * 1024; // 100 MB hard cap
    if (file.size > MAX_BYTES) {
      return fromErrorToFormState(new Error('File exceeds 100MB limit'));
    }

    const arrayBuffer = await file.arrayBuffer();
    if (arrayBuffer.byteLength > MAX_BYTES) {
      return fromErrorToFormState(new Error('File exceeds 100MB limit'));
    }
    const pdfBuffer = Buffer.from(arrayBuffer);

    const sdk = await getBackendUserGraphqlSdk();

    // Create policy using GraphQL UpsertPolicy mutation
    const policy = await sdk.UpsertPolicy({
      policy: {
        name: name.trim(),
        source: 'PDF Upload',
        documents: null,
        status: 'PENDING',
        type: null,
      },
    });

    if (!policy.insert_origin_policy_one?.id) {
      return fromErrorToFormState(
        new Error('Failed to create policy in database'),
      );
    }

    // Process PDF extraction asynchronously (fire and forget)
    extractPolicyFromPdf(pdfBuffer, policy.insert_origin_policy_one.id).catch(
      (error) => {
        console.error('Error extracting policy from PDF:', error);
        return fromErrorToFormState(
          new Error('Error extracting policy from PDF'),
        );
      },
    );

    return {
      status: 'SUCCESS' as const,
      message: 'Policy created successfully',
      fieldErrors: {},
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Error creating policy from PDF:', error);
    return fromErrorToFormState(error);
  }
}

export const updatePolicy = async (policy: Policy, locationId?: string) => {
  const location =
    (await googlePlaceIdToLocation(
      locationId || process.env.DEFAULT_GOOGLE_PLACE_ID || '',
    )) || undefined;

  try {
    const sdk = await getBackendUserGraphqlSdk();

    // Update policy using GraphQL UpdatePolicy mutation
    await sdk.UpdatePolicy({
      id: policy.id,
      object: {
        status: policy.status || 'PENDING',
        location: location,
        documents: policy.documents,
        type: policy.type,
        source: policy.source,
        name: policy.name,
      },
    });

    return {
      status: 'SUCCESS' as const,
      message: 'Policy updated successfully',
      fieldErrors: {},
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Error updating policy:', error);
    return fromErrorToFormState(error);
  }
};

export const deletePolicy = async (id: string) => {
  try {
    const sdk = await getBackendUserGraphqlSdk();

    // Delete policy using GraphQL DeletePolicy mutation
    await sdk.DeletePolicy({
      id: id,
    });

    return {
      status: 'SUCCESS' as const,
      message: 'Policy deleted successfully',
      fieldErrors: {},
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Error deleting policy:', error);
    return fromErrorToFormState(error);
  }
};
