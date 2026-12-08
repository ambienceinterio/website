export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  isPlaceholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'The CNC cutting accuracy and consistency we received from Ambience improved our installation time significantly. A dependable production partner.',
    name: '[Client Name]',
    role: '[Interior Designer, Company]',
    isPlaceholder: true,
  },
  {
    id: 2,
    quote:
      'Their cutting list preparation and material assessment saved us from costly mistakes on a complex residential project.',
    name: '[Client Name]',
    role: '[Contractor, Company]',
    isPlaceholder: true,
  },
  {
    id: 3,
    quote:
      'Ambience delivered our facade components with precise dimensions and clean edges. The quality of finishing was exactly what we needed.',
    name: '[Client Name]',
    role: '[Architect, Studio]',
    isPlaceholder: true,
  },
  {
    id: 4,
    quote:
      'Professional, responsive and technically capable. Ambience is a production partner we trust with our custom requirements.',
    name: '[Client Name]',
    role: '[Project Manager, Firm]',
    isPlaceholder: true,
  },
];
