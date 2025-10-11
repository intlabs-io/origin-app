import { getM2MGraphqlSdk } from '@/lib/graphql';
import { PolicyFragment } from '@/lib/graphql/sdk';

/**
 * Fetches and formats policy strings from GraphQL database.
 *
 *  - POLICY: retrieves multiple policies by uuid and formats them.
 *
 * The returned array is suitable for concatenation with `\n` to build the
 * prompt used by the OpenAI agent.
 */
export const findPoliciesAndFormat = async (
  policies: PolicyFragment[],
): Promise<string[]> => {
  const formattedStrings: string[] = [];

  // Extract UUIDs from the policies array
  const policyIds = policies.map((policy) => policy.id).filter(Boolean); // Remove any undefined/null UUIDs

  if (policyIds.length === 0) {
    return formattedStrings;
  }

  try {
    const sdk = await getM2MGraphqlSdk();

    // Fetch policies from GraphQL
    const result = await sdk.GetPoliciesByIds({
      ids: policyIds,
    });

    // Format the policies
    for (const policyData of result.origin_policy) {
      if (policyData) {
        let formatted = `${policyData.name} Privacy Policy. Documents: `;

        // Handle documents array - it's stored as jsonb in the database
        const documents =
          (policyData.documents as Array<{ title: string; snippet: string }>) ||
          [];

        formatted += documents
          .map(
            (doc: { title: string; snippet: string }) =>
              `Section: ${doc.title} - Reference: '${doc.snippet}'.`,
          )
          .join(' ');
        formattedStrings.push(formatted);
      }
    }
  } catch (error) {
    console.error('Error fetching policies:', error);
    // Return empty array on error rather than throwing
  }

  return formattedStrings;
};
