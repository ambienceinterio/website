/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/blogs', destination: '/blog', permanent: true },
      { source: '/blogs/:slug', destination: '/blog/:slug', permanent: true },
      { source: '/faqs', destination: '/faq', permanent: true },
      { source: '/services/non-metal-cnc', destination: '/services/non-metal-cnc-router-cutting', permanent: true },
      { source: '/services/metal-cnc', destination: '/services/metal-fiber-laser-cutting', permanent: true },
      { source: '/services/edge-branding', destination: '/services/edge-banding', permanent: true },
      { source: '/services/panelsaw-sheet-cutting', destination: '/services/panel-sheet-cutting', permanent: true },
      { source: '/services/mica-pressing', destination: '/services/mica-lamination-pressing', permanent: true },
      { source: '/projects/facade', destination: '/products/facades', permanent: true },
      { source: '/projects/pergola', destination: '/products/pergolas', permanent: true },
      { source: '/projects/pooja-units', destination: '/products/pooja-units', permanent: true },
      { source: '/projects/partitions', destination: '/products/partitions', permanent: true },
      { source: '/projects/balcony', destination: '/products/balconies', permanent: true },
      { source: '/projects/handrails', destination: '/products/handrails', permanent: true },
      { source: '/projects/gate', destination: '/products/gates', permanent: true },
      { source: '/projects/dining-interiors', destination: '/products/dining-interiors', permanent: true },
      { source: '/projects/living-interior', destination: '/products/living-interiors', permanent: true },
      { source: '/projects/bedroom-interior', destination: '/products/bedroom-interiors', permanent: true },
      { source: '/projects/project-1', destination: '/products/kitchen-interiors', permanent: true },
    ];
  },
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
