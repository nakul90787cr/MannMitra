import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static file serving for video files
  experimental: {
    // Optimize video loading
    optimizePackageImports: ['video.js'],
  },
  // Add custom headers for video files
  async headers() {
    return [
      {
        source: '/backgrounds/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
