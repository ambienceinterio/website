import archive from './archive.json';
export interface BlogPost {
  id: number;
  archived?: boolean;
  excludeFromSearch?: boolean;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  date: string;
  imageQuery: string;
  isPlaceholder: boolean;
  seoTitle: string;
  seoDescription: string;
}

export const blogCategories = [
  'CNC Cutting',
  'Interior Manufacturing',
  'Material Guide',
  'Edge Banding',
  'Mica Pressing',
  'Interior Production',
  'Kerala Interior Industry',
  'Manufacturing Tips',
  'Project Guides',
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'cnc-router-cutting-for-interior-designers',
    title: 'CNC Router Cutting: A Practical Guide for Interior Designers',
    excerpt:
      'Understanding how CNC router cutting works helps interior designers plan components that are accurate, repeatable and production-ready.',
    category: 'CNC Cutting',
    author: 'Ambience Editorial',
    date: '2026-01-15',
    imageQuery: 'cnc router machine workshop',
    isPlaceholder: true,
    seoTitle: 'CNC Router Cutting Guide for Interior Designers | Ambience',
    seoDescription:
      'A practical guide to CNC router cutting for interior designers and architects in Kerala.',
    content: [
      'CNC router cutting has become a central capability in modern interior manufacturing. For interior designers and architects, understanding how the process works helps in planning components that are accurate, repeatable and production-ready.',
      'A CNC router uses computer-controlled cutting tools to shape sheet materials such as MDF, plywood and acrylic. The process begins with a digital file — typically a CAD drawing — that defines the geometry of each component. The machine then cuts the material to the specified dimensions with a high degree of consistency.',
      'For interior projects, CNC router cutting is used to produce decorative panels, pooja unit components, partition screens, wall features and a range of custom elements. The key advantage is repeatability: once a file is prepared, the same component can be produced multiple times with consistent quality.',
      'When planning a project for CNC production, designers should consider material thickness, grain direction, tool diameter and tolerances. Providing a clear cutting list with accurate dimensions helps the factory produce components efficiently and reduces the risk of errors.',
      'At Ambience Interior Factory, we work closely with designers to translate their drawings into production-ready files. Our team can advise on material selection, cutting considerations and finishing requirements to ensure the final component meets the project specification.',
    ],
  },
  {
    id: 2,
    slug: 'edge-banding-finish-quality',
    title: 'Why Edge Banding Matters for Interior Finish Quality',
    excerpt:
      'Edge banding is a small detail with a big impact. Here is why it matters and what to look for in a quality finish.',
    category: 'Edge Banding',
    author: 'Ambience Editorial',
    date: '2026-02-01',
    imageQuery: 'edge banding woodworking detail',
    isPlaceholder: true,
    seoTitle: 'Edge Banding and Interior Finish Quality | Ambience',
    seoDescription:
      'Why edge banding matters for premium interior finish quality and what to look for.',
    content: [
      'Edge banding is the process of applying a thin strip of material to the exposed edges of boards and panels. While it may seem like a small detail, it has a significant impact on the visual and functional quality of an interior component.',
      'A well-applied edge band protects the core material from moisture, improves durability and creates a cohesive appearance by matching the panel surface. Poorly applied banding, on the other hand, can peel, gap at corners or mismatch the surface finish — undermining the perceived quality of the entire piece.',
      'Quality edge banding depends on several factors: correct band thickness and material, precise application temperature, clean trimming and careful corner finishing. At Ambience, we pay attention to each of these factors to deliver edges that are clean, durable and visually consistent with the component surface.',
      'For designers, specifying edge banding requirements early in the project helps ensure the factory can source the right materials and allocate the appropriate processing time. Clear communication on band colour, thickness and finish is essential for a premium result.',
    ],
  },
  {
    id: 3,
    slug: 'preparing-a-cutting-list',
    title: 'How to Prepare a Cutting List for Factory Production',
    excerpt:
      'A well-prepared cutting list is the foundation of efficient production. Here is what to include and why it matters.',
    category: 'Manufacturing Tips',
    author: 'Ambience Editorial',
    date: '2026-02-20',
    imageQuery: 'technical drawings workshop plans',
    isPlaceholder: true,
    seoTitle: 'Cutting List Preparation Guide | Ambience Interior Factory',
    seoDescription:
      'How to prepare a cutting list for efficient interior factory production in Kerala.',
    content: [
      'A cutting list is a structured document that defines every component to be produced from a sheet or board. It is the primary instruction that guides factory production and directly affects material efficiency, accuracy and assembly fit.',
      'A good cutting list includes the following for each component: a reference or part number, material specification, length, width, thickness, quantity, edge banding requirements and any notes on grain direction or finishing. Organising this information clearly reduces production errors and material waste.',
      'When preparing a cutting list, it is helpful to group components by material and thickness. This allows the factory to plan sheet usage efficiently and minimise offcuts. Including a sketch or drawing reference for complex components further improves clarity.',
      'At Ambience Interior Factory, we assist clients with cutting list preparation. If you have project requirements but are unsure how to structure the list, our team can help translate your dimensions and specifications into production-ready instructions.',
    ],
  },
  {
    id: 4,
    slug: 'metal-fiber-laser-cutting-applications',
    title: 'Metal Fiber Laser Cutting: Applications for Interior and Architectural Projects',
    excerpt:
      'From gate panels to facade screens, metal fiber laser cutting enables precise custom fabrication across a range of applications.',
    category: 'Interior Manufacturing',
    author: 'Ambience Editorial',
    date: '2026-03-05',
    imageQuery: 'fiber laser cutting metal sparks',
    isPlaceholder: true,
    seoTitle: 'Metal Fiber Laser Cutting Applications | Ambience',
    seoDescription:
      'Applications of metal fiber laser cutting for interior and architectural projects in Kerala.',
    content: [
      'Metal fiber laser cutting is a versatile production process that uses a high-power laser to cut metal sheets with precision. It is widely used in interior and architectural manufacturing for components that require clean edges, complex geometries and consistent quality.',
      'Common applications include gate panels and decorative gate cut-outs, handrail infills and railing panels, facade screens and cladding elements, balcony panels and custom metal fabrication components. The process handles a range of metal sheet thicknesses, making it suitable for both structural and decorative work.',
      'For designers, the key benefit of laser cutting is design freedom. Complex patterns and geometries that would be difficult or impossible with traditional cutting methods can be produced accurately and repeatably. This makes laser cutting ideal for decorative screens, custom panels and feature elements.',
      'When specifying laser-cut components, designers should consider material type and thickness, the minimum feature size the laser can produce, and the finish required after cutting. At Ambience, we can advise on these considerations and produce components to your specification.',
    ],
  },
  {
    id: 5,
    slug: 'kerala-interior-manufacturing-industry',
    title: 'The Interior Manufacturing Industry in Kerala: An Overview',
    excerpt:
      'Kerala’s interior industry is evolving, with growing demand for professional manufacturing and production support.',
    category: 'Kerala Interior Industry',
    author: 'Ambience Editorial',
    date: '2026-03-20',
    imageQuery: 'kerala architecture modern building',
    isPlaceholder: true,
    seoTitle: 'Interior Manufacturing Industry in Kerala | Ambience',
    seoDescription:
      'An overview of the evolving interior manufacturing industry in Kerala.',
    content: [
      'Kerala’s interior industry has seen significant growth in recent years, driven by increasing demand for quality residential and commercial interiors. As projects become more complex, the role of professional manufacturing and production support has become increasingly important.',
      'Historically, much interior production was handled by small workshops with limited automation. Today, the industry is shifting towards facilities with CNC and laser cutting capabilities, controlled lamination and pressing processes, and structured production workflows. This shift improves quality, consistency and turnaround times.',
      'For interior designers, architects and contractors in Kerala, working with a dedicated manufacturing partner offers several advantages: access to advanced machinery, consistent production quality, and the ability to focus on design and site execution while the factory handles production.',
      'Ambience Interior Factory is part of this evolving industry, providing professional manufacturing support from our facility in Killipalam, Thiruvananthapuram. We work with professionals across Kerala to deliver production-ready interior components.',
    ],
  },
  {
    id: 6,
    slug: 'choosing-materials-for-interior-production',
    title: 'Choosing the Right Materials for Interior Production',
    excerpt:
      'Material selection affects finish, durability, cost and production method. Here is a guide to the key considerations.',
    category: 'Material Guide',
    author: 'Ambience Editorial',
    date: '2026-04-01',
    imageQuery: 'interior material samples wood panels',
    isPlaceholder: true,
    seoTitle: 'Material Selection Guide for Interior Production | Ambience',
    seoDescription:
      'A guide to choosing the right materials for interior manufacturing and production.',
    content: [
      'Material selection is one of the most important decisions in an interior project. The chosen material affects the finish, durability, cost and the production method used to manufacture the component.',
      'For panel-based components, materials such as MDF, plywood and particleboard are common. MDF offers a smooth surface ideal for lamination and painting. Plywood provides strength and moisture resistance. The choice depends on the application, finish requirement and structural needs of the component.',
      'For surface finishing, laminates (mica) are available in a wide range of colours and textures. Acrylic and PU finishes offer a premium look but require specific production processes. The edge banding material should match the surface finish for a cohesive appearance.',
      'For metal components, the material type and thickness must be appropriate for the application — structural elements require thicker stock, while decorative panels can use thinner sheets. The finishing process (powder coating, painting or brushing) should also be considered early in the project.',
      'At Ambience, we provide material quality assessment support to help clients make informed choices. By understanding the application, finish requirement and project constraints, we can recommend materials that will perform well in production and in use.',
    ],
  },
  ...archive.map(({ slug, title, date, body }, index) => {
    const excerpt = body.split(/(?<=\.) /)[0];
    return {
      id: 1000 + index, slug, title, date, excerpt, archived: true,
      excludeFromSearch: /factories|enchakkal/i.test(title + ' ' + body) || archive.findIndex(p => p.title.trim().toLowerCase() === title.trim().toLowerCase()) !== index,
      category: 'Archive', author: 'Ambience Interior Factory', imageQuery: '',
      isPlaceholder: false, seoTitle: title, seoDescription: excerpt,
      content: [body.slice(excerpt.length).trim() || body],
    };
  }),
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, count: number = 3): BlogPost[] {
  return blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, count)
    .concat(
      blogPosts.filter(
        (p) => p.slug !== post.slug && p.category !== post.category
      )
    )
    .slice(0, count);
}
