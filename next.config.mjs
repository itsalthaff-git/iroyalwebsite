/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  distDir: 'dist',
  output: 'export',
  images: {
    unoptimized: true,
  },
  exclude: ['data'],
  // basePath: '/ira-front',
  // assetPrefix: '/ira-front',
};

export default nextConfig;
