/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.olx.com.br',
      },
    ],
  },
}

export default nextConfig
