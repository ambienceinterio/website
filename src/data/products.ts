export interface Product {
  id: number;
  slug: string;
  name: string;
  category: 'Architectural' | 'Interior' | 'Components';
  shortDescription: string;
  description: string;
  heroImageQuery: string;
  galleryQueries: string[];
  applications: string[];
  capabilities: string[];
  relatedSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export const products: Product[] = [
  {
    id: 1,
    slug: 'facades',
    name: 'Facades',
    category: 'Architectural',
    shortDescription:
      'Precision-manufactured architectural facades that define the identity of a space.',
    description:
      'Ambience Interior Factory produces architectural facade components with exacting dimensional accuracy. From panel routing to laser-cut metal detailing, each facade element is manufactured to integrate cleanly with the structural and aesthetic requirements of the project. Our production supports a range of materials and finishes, enabling designers and builders to realise complex facade systems with dependable consistency.',
    heroImageQuery: 'modern building facade architecture',
    galleryQueries: [
      'architectural facade panels',
      'metal facade detailing',
      'laser cut facade screen',
      'building exterior cladding',
    ],
    applications: [
      'Commercial building facades',
      'Residential exterior cladding',
      'Feature entrance facades',
      'Decorative facade screens',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Metal fiber laser cutting',
      'Panel sheet cutting',
      'Edge banding',
    ],
    relatedSlugs: ['pergolas', 'partitions', 'gates', 'custom-components'],
    seoTitle: 'Laser Cut Facades in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Share a facade elevation and panel sizes for a custom CNC or laser cutting estimate. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 2,
    slug: 'pergolas',
    name: 'Pergolas',
    category: 'Architectural',
    shortDescription:
      'Structurally precise pergola components manufactured for outdoor and landscape projects.',
    description:
      'Pergolas demand structural integrity and clean finishing. Ambience manufactures pergola components — posts, beams, rafters, screens and connectors — with production processes that ensure accurate dimensions and consistent material quality. Components are produced to specification and delivered ready for site assembly, reducing installation time and improving finish quality.',
    heroImageQuery: 'modern garden pergola structure',
    galleryQueries: [
      'wooden pergola detail',
      'metal pergola framework',
      'pergola outdoor space',
      'pergola shade structure',
    ],
    applications: [
      'Residential garden pergolas',
      'Commercial landscape structures',
      'Terrace shade structures',
      'Resort and hospitality pergolas',
    ],
    capabilities: [
      'Panel sheet cutting',
      'Metal fiber laser cutting',
      'Mini fixing',
      'Site visit',
    ],
    relatedSlugs: ['facades', 'balconies', 'handrails', 'custom-components'],
    seoTitle: 'Custom Pergolas in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Plan a pergola with your terrace dimensions, preferred pattern and material. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 3,
    slug: 'pooja-units',
    name: 'Pooja Units',
    category: 'Interior',
    shortDescription:
      'Custom-manufactured pooja unit components with precise CNC detailing and fine finishing.',
    description:
      'Pooja units require intricate patterns, precise cutting and refined finishing. Ambience Interior Factory produces pooja unit components using CNC router cutting for non-metal materials and laser cutting for metal detailing. From mandapa-style frameworks to lattice screens and panel inlays, each component is manufactured to the designer’s specification with attention to detail and consistency.',
    heroImageQuery: 'traditional indian pooja room mandir interior',
    galleryQueries: [
      'pooja unit carved detail',
      'mandir interior woodwork',
      'pooja room lattice screen',
      'home temple unit design',
    ],
    applications: [
      'Residential pooja rooms',
      'Apartment mandir units',
      'Temple interior components',
      'Custom devotional space detailing',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Mica lamination',
      'Edge banding',
      'Mini fixing',
    ],
    relatedSlugs: ['living-interiors', 'bedroom-interiors', 'partitions', 'cnc-cuttings'],
    seoTitle: 'Pooja Units and Prayer Cabinets in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Explore custom prayer units with decorative screens, shelves and storage. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 4,
    slug: 'partitions',
    name: 'Partitions',
    category: 'Interior',
    shortDescription:
      'Precisely cut partition panels and frameworks for functional space division.',
    description:
      'Partitions are essential for defining spaces without permanent walls. Ambience manufactures partition components — panels, frames, screens and connectors — with accurate cutting and clean edge banding. Whether for office cubicles, residential room dividers or decorative screens, components are produced to integrate seamlessly into the site environment.',
    heroImageQuery: 'modern office glass partition interior',
    galleryQueries: [
      'wooden partition screen',
      'laser cut partition panel',
      'office partition wall',
      'decorative room divider',
    ],
    applications: [
      'Office partition systems',
      'Residential room dividers',
      'Decorative screen partitions',
      'Retail space zoning',
    ],
    capabilities: [
      'Panel sheet cutting',
      'Non-metal CNC router cutting',
      'Edge banding',
      'Mini fixing',
    ],
    relatedSlugs: ['facades', 'pooja-units', 'living-interiors', 'custom-components'],
    seoTitle: 'CNC Room Partitions in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Choose a decorative partition for your living room, dining area or office. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 5,
    slug: 'balconies',
    name: 'Balconies',
    category: 'Architectural',
    shortDescription:
      'Balcony frameworks and panel components manufactured to structural specifications.',
    description:
      'Balcony components require precise fabrication and durable finishing. Ambience manufactures balcony panels, rail infills, screens and structural detailing using CNC and laser cutting processes. Components are produced to the required dimensions and finish, ready for site installation and integration with the building structure.',
    heroImageQuery: 'modern apartment balcony railing',
    galleryQueries: [
      'balcony metal railing detail',
      'laser cut balcony panel',
      'apartment balcony design',
      'balcony screen panel',
    ],
    applications: [
      'Residential balcony railings',
      'Apartment balcony screens',
      'Decorative balcony panels',
      'Safety railing infills',
    ],
    capabilities: [
      'Metal fiber laser cutting',
      'Panel sheet cutting',
      'Mini fixing',
      'Site visit',
    ],
    relatedSlugs: ['handrails', 'pergolas', 'gates', 'facades'],
    seoTitle: 'Balcony Panels in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Request custom balcony panels based on your measurements and design. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 6,
    slug: 'handrails',
    name: 'Handrails',
    category: 'Architectural',
    shortDescription:
      'Precision-cut handrail components for staircases, balconies and walkways.',
    description:
      'Handrails combine safety with aesthetics. Ambience manufactures handrail components — posts, infill panels, brackets and decorative elements — with laser cutting and fabrication processes. Each component is produced to the required profile and finish, ensuring structural reliability and a consistent appearance across the installation.',
    heroImageQuery: 'modern staircase handrail metal',
    galleryQueries: [
      'handrail metal detail',
      'laser cut handrail panel',
      'staircase railing design',
      'balcony handrail infill',
    ],
    applications: [
      'Staircase handrails',
      'Balcony railings',
      'Walkway safety rails',
      'Decorative railing infills',
    ],
    capabilities: [
      'Metal fiber laser cutting',
      'Panel sheet cutting',
      'Mini fixing',
      'Site visit',
    ],
    relatedSlugs: ['balconies', 'gates', 'pergolas', 'custom-components'],
    seoTitle: 'Custom Handrails in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Discuss handrail materials, staircase measurements and finishing options. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 7,
    slug: 'gates',
    name: 'Gates',
    category: 'Architectural',
    shortDescription:
      'Custom gate panels and frameworks with intricate laser-cut detailing.',
    description:
      'Gates are often the first statement of a property. Ambience manufactures gate components — panels, frames, decorative cut-outs and structural elements — using metal fiber laser cutting and fabrication processes. From security-focused designs to ornamental entrances, components are produced to specification with clean edges and consistent quality.',
    heroImageQuery: 'modern metal gate entrance design',
    galleryQueries: [
      'laser cut gate panel',
      'metal gate decorative detail',
      'entrance gate design',
      'automated gate framework',
    ],
    applications: [
      'Residential entrance gates',
      'Commercial property gates',
      'Decorative gate panels',
      'Security gate frameworks',
    ],
    capabilities: [
      'Metal fiber laser cutting',
      'Panel sheet cutting',
      'Mini fixing',
      'Site visit',
    ],
    relatedSlugs: ['handrails', 'balconies', 'facades', 'custom-components'],
    seoTitle: 'Laser Cut Gates in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Send your gate dimensions and preferred metal cutting pattern for a quote. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 8,
    slug: 'dining-interiors',
    name: 'Dining Interiors',
    category: 'Interior',
    shortDescription:
      'Dining interior components manufactured with precision panelling and fine finishing.',
    description:
      'Dining spaces benefit from tailored panelling, storage and decorative detailing. Ambience manufactures dining interior components — wall panels, cabinets, buffet units, ceiling features and decorative screens — with CNC cutting, edge banding and lamination processes. Each element is produced to the designer’s specification for a refined and cohesive dining environment.',
    heroImageQuery: 'modern dining room interior design',
    galleryQueries: [
      'dining room wall panel',
      'dining cabinet detail',
      'dining area ceiling feature',
      'dining interior woodwork',
    ],
    applications: [
      'Residential dining rooms',
      'Restaurant dining interiors',
      'Dining panelling and storage',
      'Decorative dining features',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Mica lamination',
      'Edge banding',
      'Mini fixing',
    ],
    relatedSlugs: ['living-interiors', 'kitchen-interiors', 'bedroom-interiors', 'pooja-units'],
    seoTitle: 'Dining Rooms and Crockery Units in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Plan a dining area with fitted crockery storage, glass displays and open shelves. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 9,
    slug: 'living-interiors',
    name: 'Living Interiors',
    category: 'Interior',
    shortDescription:
      'Living room components — panelling, TV units, ceilings and features — manufactured to spec.',
    description:
      'Living rooms are the focal point of a home. Ambience manufactures living interior components including feature walls, entertainment units, ceiling elements, storage systems and decorative screens. With CNC routing, lamination and edge banding, each component is produced for seamless integration and a premium finish.',
    heroImageQuery: 'modern living room interior tv unit',
    galleryQueries: [
      'living room wall panel',
      'tv unit detail',
      'living room ceiling feature',
      'living interior storage unit',
    ],
    applications: [
      'Residential living rooms',
      'Apartment lounge areas',
      'Feature wall panelling',
      'Entertainment and storage units',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Mica lamination',
      'Edge banding',
      'Mini fixing',
    ],
    relatedSlugs: ['dining-interiors', 'bedroom-interiors', 'kitchen-interiors', 'pooja-units'],
    seoTitle: 'Living Rooms and TV Units in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Explore TV wall panels, floating consoles and built-in living room storage. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 10,
    slug: 'bedroom-interiors',
    name: 'Bedroom Interiors',
    category: 'Interior',
    shortDescription:
      'Bedroom interior components — wardrobes, headboards, panelling — manufactured precisely.',
    description:
      'Bedrooms require storage, comfort and refined detailing. Ambience manufactures bedroom interior components including wardrobes, headboard panels, bedside units, dressing features and wall panelling. Components are produced with accurate cutting, edge banding and lamination for a consistent and durable finish.',
    heroImageQuery: 'modern bedroom wardrobe interior',
    galleryQueries: [
      'bedroom wardrobe detail',
      'headboard panel design',
      'bedroom wall panelling',
      'bedroom dressing unit',
    ],
    applications: [
      'Residential bedroom wardrobes',
      'Headboard and panelling',
      'Bedside and dressing units',
      'Bedroom feature walls',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Mica lamination',
      'Edge banding',
      'Mini fixing',
    ],
    relatedSlugs: ['living-interiors', 'dining-interiors', 'kitchen-interiors', 'pooja-units'],
    seoTitle: 'Bedroom Interiors and Wardrobes in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Plan fitted wardrobes, dressing units and a study desk around your bedroom layout. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 11,
    slug: 'kitchen-interiors',
    name: 'Kitchen Interiors',
    category: 'Interior',
    shortDescription:
      'Modular kitchen components manufactured with precise cutting and durable edge banding.',
    description:
      'Kitchens demand dimensional accuracy and durable finishing. Ambience manufactures kitchen interior components — cabinet bodies, shutters, panels, profiles and internal fittings — using panel sheet cutting, edge banding and mini fixing processes. Components are produced to cutting lists for efficient assembly and a consistent, premium finish.',
    heroImageQuery: 'modern modular kitchen interior cabinets',
    galleryQueries: [
      'kitchen cabinet detail',
      'modular kitchen shutter',
      'kitchen pantry unit',
      'kitchen interior panelling',
    ],
    applications: [
      'Modular residential kitchens',
      'Apartment kitchen units',
      'Commercial kitchen panelling',
      'Kitchen storage systems',
    ],
    capabilities: [
      'Panel sheet cutting',
      'Edge banding',
      'Mica lamination',
      'Mini fixing',
    ],
    relatedSlugs: ['dining-interiors', 'living-interiors', 'bedroom-interiors', 'custom-components'],
    seoTitle: 'Modular Kitchens in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Explore modular kitchen cabinets, laminate finishes, storage and panel options. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 12,
    slug: 'cnc-cuttings',
    name: 'CNC Cuttings',
    category: 'Components',
    shortDescription:
      'Custom CNC-cut patterns, profiles and components for non-metal and metal materials.',
    description:
      'CNC cutting is at the core of Ambience’s production capability. We produce custom-cut patterns, profiles and components for a range of materials including MDF, plywood, acrylic and compatible non-metal sheets, as well as metal components via fiber laser cutting. From intricate decorative patterns to structural profiles, each cut is produced to specification with consistent accuracy.',
    heroImageQuery: 'cnc router cutting machine wood',
    galleryQueries: [
      'cnc cut pattern detail',
      'laser cut metal component',
      'cnc routed decorative panel',
      'precision cut acrylic piece',
    ],
    applications: [
      'Decorative cut patterns',
      'Structural profiles',
      'Custom component production',
      'Prototype and batch cutting',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Metal fiber laser cutting',
      'Panel sheet cutting',
      'Cutting list preparation',
    ],
    relatedSlugs: ['custom-components', 'facades', 'partitions', 'pooja-units'],
    seoTitle: 'Decorative CNC Panels in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Compare routed MDF and plywood designs with laser cut metal screens. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
  {
    id: 13,
    slug: 'custom-components',
    name: 'Custom Components',
    category: 'Components',
    shortDescription:
      'Bespoke components manufactured to designer, architect and project specifications.',
    description:
      'When a project requires something outside the standard catalogue, Ambience’s custom component production fills the gap. We work from drawings, reference images or cutting lists to manufacture bespoke components across a range of materials and processes. From one-off prototypes to production batches, each component is produced with the same precision and quality focus as our standard output.',
    heroImageQuery: 'custom manufactured metal component',
    galleryQueries: [
      'custom fabricated component',
      'bespoke interior detail',
      'custom cut panel piece',
      'specialty manufactured part',
    ],
    applications: [
      'Bespoke project requirements',
      'Prototype component production',
      'Custom decorative elements',
      'Specialist fabrication support',
    ],
    capabilities: [
      'Non-metal CNC router cutting',
      'Metal fiber laser cutting',
      'Panel sheet cutting',
      'Mini fixing',
    ],
    relatedSlugs: ['cnc-cuttings', 'facades', 'partitions', 'pooja-units'],
    seoTitle: 'Custom Furniture Components in Trivandrum | Ambience Interior Factory',
    seoDescription: 'Order cabinet parts and made-to-size furniture components from your drawings. Visit Ambience Interior Factory in Killipalam, Trivandrum.',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is Product => Boolean(p));
}
