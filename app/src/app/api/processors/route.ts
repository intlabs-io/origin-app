import { NextResponse } from 'next/server';

import { getAuthenticatedClient } from '@/lib/google-auth';

import { getProcessorUrlFromSourceType } from '../helpers/getProcessorUrlFromSourceType';

export async function GET(request: Request) {
  // Parse the URL to get the 'processor' query param
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');

  if (!type) {
    return NextResponse.json(
      { error: 'please provide a processor' },
      { status: 400 },
    );
  }

  try {
    const processorUrl = await getProcessorUrlFromSourceType(type);

    // Get an authenticated client for the processor service.
    // The library handles fetching the ID token from the metadata server.
    const client = await getAuthenticatedClient(processorUrl);

    // Make a request to the processor service.
    const response = await client.fetch(`${processorUrl}/healthz/ready`);

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error calling processor service:', error);
    // It's good practice to not expose the internal error message to the client.
    return NextResponse.json(
      { error: 'Failed to call processor service.', data: error },
      { status: 500 },
    );
  }
}
