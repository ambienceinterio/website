export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  { id: 101, question: 'How much do home interiors cost in Trivandrum?', answer: 'The quote depends on room measurements, cabinet sizes, board type, finishes, hardware and installation. Send a floor plan and a room-by-room list so we can estimate your project.' },
  { id: 102, question: 'Can I order just the panels for a modular kitchen?', answer: 'Yes. Send the length, width, thickness and quantity of each panel. Mark the exposed edges for banding and specify the laminate for each face. We can also prepare a cutting list from your measurements.' },
  {
    id: 1,
    question: 'What is an interior factory?',
    answer:
      'An interior factory is a manufacturing and production facility that handles the backend work required to produce interior components — such as CNC cutting, panel processing, edge banding, lamination and fabrication. Ambience Interior Factory serves as the production partner behind interior designers, architects, contractors and project teams.',
  },
  {
    id: 2,
    question: 'What services does Ambience Interior Factory provide?',
    answer:
      'Ambience provides non-metal CNC router cutting, metal fiber laser cutting, panel sheet cutting, edge banding, mica lamination and pressing, mini fixing, site visits, cutting list preparation and material quality assessment.',
  },
  {
    id: 3,
    question: 'Do you provide CNC cutting in Trivandrum?',
    answer:
      'Yes. Ambience Interior Factory is located in Killipalam, Thiruvananthapuram, and provides CNC cutting services for compatible non-metal materials and metal components via fiber laser cutting.',
  },
  {
    id: 4,
    question: 'Do you provide metal fiber laser cutting?',
    answer:
      'Yes. We provide metal fiber laser cutting for a range of metal sheet thicknesses and profiles, supporting gate panels, handrail infills, facade screens, balcony panels and custom fabrication requirements.',
  },
  {
    id: 5,
    question: 'Do you provide non-metal CNC router cutting?',
    answer:
      'Yes. Our non-metal CNC router cutting service handles MDF, plywood, acrylic and other compatible sheet materials, producing precision-cut components for interior and architectural applications.',
  },
  {
    id: 6,
    question: 'Do you provide edge banding?',
    answer:
      'Yes. We apply edge banding to board and panel edges with attention to alignment, adhesion and corner quality, supporting a range of band materials and finishes.',
  },
  {
    id: 7,
    question: 'Do you provide mica pressing?',
    answer:
      'Yes. Ambience provides mica lamination and pressing services using controlled pressing processes to ensure consistent adhesion and smooth surface finishes.',
  },
  {
    id: 8,
    question: 'Do you provide panel sheet cutting?',
    answer:
      'Yes. We cut panels and sheets to the exact dimensions specified in cutting lists, ensuring each piece is ready for downstream processing and assembly.',
  },
  {
    id: 9,
    question: 'Do you provide site visits?',
    answer:
      'Yes. We conduct site visits to assess the installation environment, review measurements and identify production considerations before manufacturing begins.',
  },
  {
    id: 10,
    question: 'Can you prepare cutting lists?',
    answer:
      'Yes. We assist with cutting list preparation, translating project requirements and dimensions into structured production instructions for efficient factory execution.',
  },
  {
    id: 11,
    question: 'Do you work with interior designers and contractors?',
    answer:
      'Yes. Ambience Interior Factory is built to serve interior designers, architects, contractors, builders and project teams who require dependable backend manufacturing and production support.',
  },
  {
    id: 12,
    question: 'Can you manufacture custom CNC patterns?',
    answer:
      'Yes. We produce custom CNC-cut patterns, profiles and components from drawings, reference images or cutting lists. From intricate decorative patterns to structural profiles, each cut is produced to specification.',
  },
  {
    id: 13,
    question: 'Where is Ambience Interior Factory located?',
    answer:
      'Ambience Interior Factory is in Killipalam near Chalai Market, Thiruvananthapuram (Trivandrum), Kerala. All factory services are at this location.',
  },
  {
    id: 14,
    question: 'How can I request a quotation?',
    answer:
      'You can request a free estimate by using the "Get a Free Estimate" button on any page, or by contacting us through the contact form, WhatsApp or email. Provide your project details and we will respond with the relevant information.',
  },
  {
    id: 15,
    question: 'How can I contact Ambience through WhatsApp?',
    answer:
      'You can reach us through the floating WhatsApp button available on every page, or through the WhatsApp link on the contact page. A prefilled message is provided for your convenience.',
  },
  {"id":16,"question":"Can I bring my own boards?","answer":"Yes. Share the material, sheet size and thickness first. We can quote for programming and processing alone or arrange materials through our suppliers."},
  {"id":17,"question":"Which files should I send?","answer":"Send DXF, CDR or PDF files by WhatsApp or email. Include units, final dimensions, quantities and finish preferences. Attach files in your messaging app after opening the enquiry."},
  {"id":18,"question":"Can you convert drawings and show a preview?","answer":"We can prepare CNC files from drawings and discuss 3D layouts before cutting. Confirm the approved revision with the team."},
  {"id":19,"question":"How large a sheet can you cut?","answer":"For planning, our standard reference is an 8 × 4 ft sheet. Previous jobs have used non-metal stock up to 18 mm and mild steel up to 10 mm. Confirm capacity for your grade and design before buying sheets."},
  {"id":20,"question":"What tolerance should I specify?","answer":"Our published CNC reference is ±0.2 mm. Share critical dimensions and fitting clearances so we can check achievable accuracy for your material and tool."},
  {"id":21,"question":"What edge finishes can I request?","answer":"Ask about 0.8 mm or 2 mm tape, pre-milling, curved edges and EVA hot-melt adhesive. Mark all exposed edges on your cutting list."},
  {"id":22,"question":"Which materials suit exterior work in Kerala?","answer":"For coastal sites, discuss stainless steel or coated GI and the maintenance each needs. Weathering steel has a distinctive patina. For partitions, check exterior-grade WPC or Multiwood with the team."},
  {"id":23,"question":"Do you work on complete interiors?","answer":"Yes. We can scope design, fabrication, modular assembly and installation together or quote for factory work alone. Tell us which stages you need."},
  {"id":24,"question":"Can you make shop signs and name boards?","answer":"Ask about engraved acrylic, layered lettering, logo panels and backlit signs. Send the artwork and mounting dimensions."},
  {"id":25,"question":"Do you install and finish metalwork?","answer":"Frame fabrication, welding, painting, powder coating and installation can be quoted separately. Availability depends on the site and design."},
  {"id":26,"question":"How long should I allow for CNC work?","answer":"Allow roughly 2–4 working days for routine orders. A batch of 20 boards may take 2–3 working days. Confirm the queue, material availability and drawing approval before scheduling installation."},
  {"id":27,"question":"Can you handle an urgent order?","answer":"Some small jobs can be ready within 24 hours. Call with your drawing and deadline to check machine availability."},
  {"id":28,"question":"Is GST included in estimates?","answer":"Estimates generally exclude GST unless stated otherwise. Check the tax line on your quotation. We provide tax invoices."},
  {"id":29,"question":"Can you deliver outside Trivandrum?","answer":"We arrange pickup, local delivery and transport across Kerala, including Kochi, Kollam and Kottayam. Freight depends on order size and distance."},
  {"id":30,"question":"How do you protect large panels?","answer":"Depending on the finish and route, we use protective layers or wooden crates. Confirm packing and freight costs with your quote."},
  {"id":31,"question":"How can I check my order status?","answer":"Send your order reference and name by WhatsApp or call the factory for a production or dispatch update."},
  {"id":32,"question":"Can I see completed work?","answer":"Request photos or videos of similar projects on WhatsApp, or arrange a factory visit to review samples."},
  {"id":33,"question":"Do you work with hotels and commercial teams?","answer":"We work with carpenters, builders, offices, shops, hotels and resorts. Our projects include work in Varkala, Kovalam, Kochi and Wayanad."},
  {"id":34,"question":"When can I visit?","answer":"See the Contact page for hours and call ahead to confirm directions and availability of the team."},
];
