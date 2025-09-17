/** @type {import('next').NextConfig} */
const nextConfig = {
  // experimental options removed (appDir is no longer needed)
  images: {
    domains: ['images.unsplash.com', 'github.com'],
  },
}

module.exports = nextConfig