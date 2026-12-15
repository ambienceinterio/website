// Centralized site configuration.
// Replace placeholder values before launch.

export const siteConfig = {
  name: 'Ambience Interior Factory',
  legalName: 'Ambience Interior Factory',
  tagline: 'Precision Behind Every Interior.',
  secondaryTagline: 'The production partner behind better interiors.',
  description:
    'Ambience Interior Factory provides home interiors, modular kitchens, CNC routing and metal laser cutting in Killipalam near Chalai Market, Thiruvananthapuram.',
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://ambienceinterio.com',

  location: {
    line1: 'Killipalam, near Chalai Market',
    city: 'Thiruvananthapuram',
    state: 'Kerala',
    country: 'India',
    full: 'Killipalam, near Chalai Market, Thiruvananthapuram, Kerala, India',
    streetAddress: process.env.NEXT_PUBLIC_FACTORY_STREET_ADDRESS?.trim() || 'Killipalam, near Chalai Market',
    mapsPin: process.env.NEXT_PUBLIC_FACTORY_MAPS_URL?.trim() || '',
    mapsUrl: process.env.NEXT_PUBLIC_FACTORY_MAPS_URL?.trim() ||
      'https://www.google.com/maps/search/?api=1&query=Ambience+Interior+Factory+Killipalam+Thiruvananthapuram',
  },

  contact: {
    secondary: '919778484204',
    phone: process.env.NEXT_PUBLIC_FACTORY_PHONE?.trim() || "+91 9778414201",
    whatsappInternational: process.env.NEXT_PUBLIC_FACTORY_WHATSAPP?.trim() || "919778414201",
    email: process.env.NEXT_PUBLIC_FACTORY_EMAIL?.trim() || "ambienceinterio11@gmail.com",
  },

  workingHours: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => ({
    day,
    hours: day === 'Sunday' ? 'Closed' : '8:30 AM – 6:30 PM',
  })),

  social: {
    instagram: process.env.NEXT_PUBLIC_FACTORY_INSTAGRAM?.trim() || "https://www.instagram.com/ambienceinteriorsfactory/",
    facebook: process.env.NEXT_PUBLIC_FACTORY_FACEBOOK?.trim() || "https://www.facebook.com/share/16g4sUZc2T/",
  },

  credits: 'Website by Triads Future',

} as const;

const phoneDigits = siteConfig.contact.phone.replace(/[^+0-9]/g, '');
export const telephoneHref = /^\+?[0-9]{7,15}$/.test(phoneDigits) ? `tel:${phoneDigits}` : '';

export const whatsappDefaultMessage =
  "Hello Ambience Interior Factory, I would like to enquire about your interior manufacturing services.";

export const enquiryEmailSubject = 'New Enquiry — Ambience Interior Factory';

// Build a WhatsApp deep link from a configurable number and message.
export function buildWhatsAppLink(message: string = whatsappDefaultMessage): string {
  const number = siteConfig.contact.whatsappInternational.replace(/[^0-9]/g, '');
  if (!/^[1-9]\d{6,14}$/.test(number)) return '';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Build a mailto link with a prefilled subject and body.
export function buildMailtoLink(body: string = '', subject: string = enquiryEmailSubject): string {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.contact.email)) return '';
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
