/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { loader: 'custom', loaderFile: './src/config/image-loader.ts' },
  async headers() {
    return [{
      source: '/images/:path*.webp',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }, {
      source: '/images/ambience-factory-tour.webm',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    }];
  },
};

module.exports = nextConfig;
