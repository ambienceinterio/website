import { photos, productPhotos } from '@/data/completed-work';

const reference = (name: string) => `/images/references/${name}.webp`;

export const siteImages = {
  factoryInterior: '/images/hero-poster.webp',
} as const;

export const serviceImages: Record<string, string> = {
  'mica-lamination-pressing': '/images/mica-lamination-cold-press.jpg',
  'panel-sheet-cutting': '/images/panelsaw-sheet-cutting.jpg',
  'edge-banding': '/images/edge-banding-machine.jpg',
  'mini-fixing': reference('cam-fastener'),
  'non-metal-cnc-router-cutting': '/images/cnc-router-factory-floor.jpg',
  'metal-fiber-laser-cutting': '/images/metal-fiber-laser-sparks.jpg',
  'site-visit': reference('site-measurement'),
  'cutting-list-preparation': reference('cutting-list'),
  'material-quality-assessment': reference('material-samples'),
};

export const productImages: Record<string, {
  hero: string;
  gallery: string[];
  completed?: ReturnType<typeof photos>;
}> = {
  ...Object.fromEntries(Object.entries(productPhotos).map(([slug, ids]) => {
    const completed = photos(ids);
    return [slug, { hero: completed[0].src, gallery: [], completed }];
  })),
  pergolas: { hero: reference('pergola'), gallery: [reference('pergola-detail')] },
  balconies: { hero: reference('balcony'), gallery: [reference('balcony-alt')] },
  'cnc-cuttings': { hero: serviceImages['non-metal-cnc-router-cutting'], gallery: [reference('cnc-router-detail')] },
};

export const blogImages: Record<string, string> = {
  'cnc-router-cutting-for-interior-designers': serviceImages['non-metal-cnc-router-cutting'],
  'edge-banding-finish-quality': serviceImages['edge-banding'],
  'preparing-a-cutting-list': serviceImages['cutting-list-preparation'],
  'metal-fiber-laser-cutting-applications': serviceImages['metal-fiber-laser-cutting'],
  'kerala-interior-manufacturing-industry': siteImages.factoryInterior,
  'choosing-materials-for-interior-production': serviceImages['material-quality-assessment'],
};
