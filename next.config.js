/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // Add your GitHub repo name here if deploying to username.github.io/repo-name
  // basePath: '/anco-contracting',
  // assetPrefix: '/anco-contracting',
}

module.exports = nextConfig

