/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'i.imgur.com', 'm.media-amazon.com', 'img.daraz.com.bd'],
  },
};

module.exports = nextConfig;
