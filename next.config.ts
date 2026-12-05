import type { NextConfig } from 'next';

const apiUrl = process.env.API_INTERNAL_URL;

if (!apiUrl) {
  throw new Error('API_INTERNAL_URL is required');
}

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
  },
  rewrites() {
    return Promise.resolve([
      { source: '/api/v1/:path*', destination: `${apiUrl}/api/v1/:path*` },
    ]);
  },
};

export default nextConfig;
