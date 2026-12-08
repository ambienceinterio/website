const reference = (name: string) => `/images/references/${name}.webp`;

export const siteImages = {
  factoryInterior: '/images/hero-poster.webp',
} as const;

export const serviceImages: Record<string, string> = {
  'mica-lamination-pressing': reference('laminate-press'),
  'panel-sheet-cutting': reference('panel-saw'),
  'edge-banding': reference('edge-banding'),
  'mini-fixing': reference('cam-fastener'),
  'non-metal-cnc-router-cutting': reference('cnc-routing'),
  'metal-fiber-laser-cutting': reference('fiber-laser'),
  'site-visit': reference('site-measurement'),
  'cutting-list-preparation': reference('cutting-list'),
  'material-quality-assessment': reference('material-samples'),
};

export const productImages: Record<string, { hero: string; gallery: string[] }> = {
  facades: { hero: reference('facade'), gallery: [reference('facade-detail')] },
  pergolas: { hero: reference('pergola'), gallery: [reference('pergola-detail')] },
  'pooja-units': { hero: reference('pooja-unit'), gallery: [reference('pooja-room')] },
  partitions: { hero: reference('partition'), gallery: [] },
  balconies: { hero: reference('balcony'), gallery: [reference('balcony-alt')] },
  handrails: { hero: reference('handrail'), gallery: [reference('handrail-alt')] },
  gates: { hero: reference('gate'), gallery: [] },
  'dining-interiors': { hero: reference('dining'), gallery: [reference('dining-detail')] },
  'living-interiors': { hero: reference('living-detail'), gallery: [reference('living-alt')] },
  'bedroom-interiors': { hero: reference('bedroom'), gallery: [reference('bedroom-detail')] },
  'kitchen-interiors': { hero: reference('kitchen'), gallery: [reference('kitchen-alt')] },
  'cnc-cuttings': { hero: serviceImages['non-metal-cnc-router-cutting'], gallery: [reference('cnc-router-detail')] },
  'custom-components': { hero: reference('custom-components'), gallery: [] },
};

export const blogImages: Record<string, string> = {
  'cnc-router-cutting-for-interior-designers': serviceImages['non-metal-cnc-router-cutting'],
  'edge-banding-finish-quality': serviceImages['edge-banding'],
  'preparing-a-cutting-list': serviceImages['cutting-list-preparation'],
  'metal-fiber-laser-cutting-applications': serviceImages['metal-fiber-laser-cutting'],
  'kerala-interior-manufacturing-industry': siteImages.factoryInterior,
  'choosing-materials-for-interior-production': serviceImages['material-quality-assessment'],
};
