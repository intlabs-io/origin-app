import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb', // Increase limit to 100MB for large file uploads
    },
    authInterrupts: true,
    turbo: {
      resolveAlias: {
        canvas: './src/empty-module.ts',
      },
    },
  },
};

export default nextConfig;
