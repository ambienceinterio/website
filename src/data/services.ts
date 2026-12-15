export interface Service {
  id: number;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  imageQuery: string;
  applications: string[];
  benefits: string[];
  seoTitle: string;
  seoDescription: string;
}

export const services: Service[] = [
  {
    id: 1,
    slug: 'mica-lamination-pressing',
    name: 'Mica Lamination / Pressing',
    shortDescription: 'Professional surface lamination and pressing for interior components.',
    description:
      'Ambience provides professional mica lamination and pressing services for interior component surfaces. Using controlled pressing processes, we ensure consistent adhesion, smooth finishes and durable surface quality across panels, shutters and components. Lamination is performed to the specified material and finish requirements, supporting both standard and custom interior production.',
    imageQuery: 'laminate pressing machine factory',
    applications: [
      'Panel surface lamination',
      'Shutter and door lamination',
      'Component surface finishing',
      'Custom laminate applications',
    ],
    benefits: [
      'Consistent adhesion and finish',
      'Controlled pressing process',
      'Supports standard and custom laminates',
      'Durable surface quality',
    ],
    seoTitle: 'Mica Lamination & Pressing Kerala | Ambience Interior Factory',
    seoDescription: 'Mica pressing and laminate bonding for cabinet shutters and panels. Send board sizes, laminate codes and quantities. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 2,
    slug: 'panel-sheet-cutting',
    name: 'Panel Sheet Cutting',
    shortDescription: 'Accurate cutting according to required dimensions and cutting lists.',
    description:
      'Panel sheet cutting is a foundational capability at Ambience. We cut panels and sheets to the exact dimensions specified in cutting lists, ensuring each piece is ready for downstream processing and assembly. Accurate cutting reduces material waste, improves assembly fit and supports efficient project execution.',
    imageQuery: 'panel sheet cutting machine factory',
    applications: [
      'Cutting list execution',
      'Panel and sheet sizing',
      'Component preparation',
      'Material optimisation',
    ],
    benefits: [
      'Accurate dimensional cutting',
      'Reduced material waste',
      'Improved assembly fit',
      'Supports standard and custom sizes',
    ],
    seoTitle: 'Panel Sheet Cutting Trivandrum | Ambience Interior Factory',
    seoDescription: 'Panel saw cutting for plywood, MDF and furniture boards. Send a cutting list with panel sizes and quantities. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 3,
    slug: 'edge-banding',
    name: 'Edge Banding',
    shortDescription: 'Clean and durable finishing for board and panel edges.',
    description:
      'Edge banding provides the clean, durable finish that distinguishes a premium interior component. Ambience applies edge banding to board and panel edges with attention to alignment, adhesion and corner quality. The process supports a range of band materials and finishes, ensuring edges match the component surface for a cohesive appearance.',
    imageQuery: 'edge banding machine woodworking',
    applications: [
      'Board and panel edge finishing',
      'Cabinet and shutter edges',
      'Shelf and component edges',
      'Custom edge band matching',
    ],
    benefits: [
      'Clean, durable edge finish',
      'Consistent adhesion',
      'Range of band materials',
      'Premium visual finish',
    ],
    seoTitle: 'Edge Banding Kerala | Ambience Interior Factory',
    seoDescription: 'Edge banding for kitchen shutters, wardrobe doors and shelves. Mark the edges and specify the tape finish. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 4,
    slug: 'mini-fixing',
    name: 'Mini Fixing',
    shortDescription: 'Precision component preparation and mini-fix solutions.',
    description:
      'Mini fixing involves the preparation of small-component connections and fixing details that contribute to the overall integrity of an interior assembly. Ambience handles mini fixing with precision, ensuring components are prepared for reliable on-site assembly and long-term performance.',
    imageQuery: 'precision component assembly factory',
    applications: [
      'Component connection preparation',
      'Small fixing details',
      'Assembly-ready components',
      'Connection reinforcement',
    ],
    benefits: [
      'Reliable component connections',
      'Assembly-ready preparation',
      'Improved on-site fit',
      'Long-term performance',
    ],
    seoTitle: 'Mini Fixing Services Trivandrum | Ambience Interior Factory',
    seoDescription: 'Mini fixing for furniture assemblies. Share the panel layout and connector details for a quote. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 5,
    slug: 'non-metal-cnc-router-cutting',
    name: 'Non-Metal CNC Router Cutting',
    shortDescription:
      'Precision routing for MDF, plywood, acrylic and other compatible sheet materials.',
    description:
      'Our non-metal CNC router cutting service produces precision-cut components from MDF, plywood, acrylic and other compatible sheet materials. From intricate decorative patterns to structural profiles, the CNC router delivers consistent accuracy across production runs. This capability supports designers and fabricators who require reliable, repeatable cutting for interior and architectural components.',
    imageQuery: 'cnc router cutting wood workshop',
    applications: [
      'Decorative pattern cutting',
      'Component profiling',
      'Sheet material processing',
      'Production batch cutting',
    ],
    benefits: [
      'High cutting accuracy',
      'Repeatable production quality',
      'Supports multiple sheet materials',
      'Suitable for custom and batch work',
    ],
    seoTitle: 'Non-Metal CNC Router Cutting in Trivandrum | Ambience Interior Factory',
    seoDescription: 'CNC router cutting for MDF, plywood and acrylic screens. Send your pattern, sheet thickness and dimensions. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 6,
    slug: 'metal-fiber-laser-cutting',
    name: 'Metal Fiber Laser Cutting',
    shortDescription:
      'Precision laser cutting for metal components and custom fabrication requirements.',
    description:
      'Metal fiber laser cutting enables precise production of metal components for architectural, structural and decorative applications. Ambience’s laser cutting service handles a range of metal sheet thicknesses and profiles, producing clean edges and accurate geometries. This capability supports gate panels, handrail infills, facade screens, balcony panels and custom fabrication requirements.',
    imageQuery: 'fiber laser cutting machine metal',
    applications: [
      'Gate and railing components',
      'Facade and screen panels',
      'Custom metal fabrication',
      'Decorative metal detailing',
    ],
    benefits: [
      'Clean, accurate edges',
      'Supports varied metal thicknesses',
      'Complex geometry capability',
      'Consistent production quality',
    ],
    seoTitle: 'Metal Fiber Laser Cutting Kerala | Ambience Interior Factory',
    seoDescription: 'Metal fibre laser cutting for gates, facades and partitions. Share the metal grade, thickness and drawing. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 7,
    slug: 'site-visit',
    name: 'Site Visit',
    shortDescription:
      'Site-based assessment to understand dimensions, requirements and production needs.',
    description:
      'Before production begins, a site visit helps establish accurate dimensions, project requirements and production needs. Ambience conducts site visits to assess the installation environment, review measurements and identify production considerations. This on-site understanding supports accurate cutting lists, appropriate material selection and a smoother production process.',
    imageQuery: 'construction site visit assessment',
    applications: [
      'Dimension verification',
      'Project requirement assessment',
      'Production planning input',
      'Material selection guidance',
    ],
    benefits: [
      'Accurate on-site understanding',
      'Informed cutting list preparation',
      'Reduced production errors',
      'Better material selection',
    ],
    seoTitle: 'Site Visit for Interior Production | Ambience Interior Factory',
    seoDescription: 'Arrange a site visit for your interior project. Share the site location, floor plan and rooms to be measured. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 8,
    slug: 'cutting-list-preparation',
    name: 'Cutting List Preparation',
    shortDescription:
      'Structured cutting requirements for efficient factory production.',
    description:
      'A well-prepared cutting list is the foundation of efficient production. Ambience assists with cutting list preparation, translating project requirements and dimensions into structured production instructions. This service supports designers and contractors who need a clear, organised breakdown of components for factory execution.',
    imageQuery: 'technical drawing cutting list plans',
    applications: [
      'Project component breakdown',
      'Production instruction preparation',
      'Material quantity planning',
      'Factory execution support',
    ],
    benefits: [
      'Structured production instructions',
      'Reduced material waste',
      'Clear component breakdown',
      'Efficient factory execution',
    ],
    seoTitle: 'Cutting List Preparation Trivandrum | Ambience Interior Factory',
    seoDescription: 'Get a cutting list for kitchen cabinets or wardrobes. Share the drawings, board thickness and finish. Ambience, Killipalam, Trivandrum.',
  },
  {
    id: 9,
    slug: 'material-quality-assessment',
    name: 'Material Quality Assessment',
    shortDescription:
      'Support in assessing materials based on application, finish and project requirements.',
    description:
      'Selecting the right material is critical to the quality and longevity of an interior component. Ambience provides material quality assessment support, helping clients evaluate materials based on application, finish requirements and project constraints. This service helps ensure that the materials entering production are appropriate for their intended use.',
    imageQuery: 'material quality inspection samples',
    applications: [
      'Material selection guidance',
      'Application-based assessment',
      'Finish compatibility review',
      'Project requirement matching',
    ],
    benefits: [
      'Informed material selection',
      'Application-appropriate choices',
      'Reduced material-related issues',
      'Better project outcomes',
    ],
    seoTitle: 'Material Quality Assessment Kerala | Ambience Interior Factory',
    seoDescription: 'Review board and finish options for your interior project before cutting and lamination. Ambience, Killipalam, Trivandrum.',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
