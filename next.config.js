/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dj7w0h47bhjwk.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'www.crunch.com',
      },

      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
    ],
  },
}

module.exports = nextConfig
