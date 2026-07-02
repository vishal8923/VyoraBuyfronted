/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'm.media-amazon.com' },
      { protocol: 'https', hostname: 'i5.walmartimages.com' },
      { protocol: 'https', hostname: 'rukminim1.flikart.com' },
      { protocol: 'https', hostname: 'fakeimg.pl' }
    ],
    unoptimized: true
  }
};

module.exports = nextConfig;
