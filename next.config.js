/** @type {import('next').NextConfig} */

const backendUrl = process.env.BACKEND_URL || 'https://boganto.com';

const nextConfig = {
  reactStrictMode: true,

  images: {
    // Enable optimization in production, disable only for local development if needed
    unoptimized: false,
    
    // Domain configuration for Image Optimization
    domains: ['localhost', 'boganto.com', 'www.boganto.com'],
    
    // Remote patterns for external and local images
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'boganto.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.boganto.com',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5173',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/**',
      },
    ],

    // Image device sizes for responsive optimization
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
    // Cache TTL for optimized images (1 hour)
    minimumCacheTTL: 3600,
    
    // Image formats to support
    formats: ['image/webp'],
    
    // Allow SVG images
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Rewrite /uploads/* requests to backend in production
  async rewrites() {
    return [
      {
        source: '/uploads/:path*',
        destination: `${backendUrl}/uploads/:path*`,
      },
    ];
  },
  
  // Environment variables available in the browser
  env: {
    BACKEND_URL: backendUrl,
  },
  
  // Disable x-powered-by header
  poweredByHeader: false,
};

module.exports = nextConfig;
