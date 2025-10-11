'use server';

import robotsParser from 'robots-parser';

import getError from '@/lib/utils/getError';

export default async function fetchRobots(
  website: string,
): Promise<{ allowed: boolean; message: string }> {
  let url: URL;
  try {
    url = new URL(website);
  } catch {
    return {
      allowed: false,
      message: 'Invalid website, needs to be a valid URL',
    };
  }

  if (!/^https?:$/.test(url.protocol)) {
    return { allowed: false, message: 'Only http/https URLs are supported' };
  }

  const baseUrl = `${url.protocol}//${url.host}`;

  try {
    const response = await fetch(`${baseUrl}/robots.txt`);
    if (!response.ok)
      return {
        allowed: true,
        message: '',
      };
    const robotsTxt = await response.text();
    const robots = robotsParser(`${baseUrl}/robots.txt`, robotsTxt);

    // Check if the link is allowed for the following user agents
    const userAgents = ['*', 'GPTBot', 'Slurp'];
    const isAllowed = userAgents.every((agent) =>
      robots.isAllowed(website, agent),
    );

    return {
      allowed: isAllowed,
      message: isAllowed ? '' : 'Link is not compliant with web scraping rules',
    };
  } catch (e) {
    console.error('Error fetching robots.txt', getError(e).message);
    return {
      allowed: true,
      message: 'Error fetching robots.txt, website is compliant by default',
    };
  }
}
