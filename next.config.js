/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [320, 375, 425, 640, 768, 1024],
    imageSizes: [200, 300, 400, 600, 800],
  },
  // Enable experimental features for better performance
  experimental: {
    optimizePackageImports: ['lodash'],
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
