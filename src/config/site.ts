// Centralized site configuration.
// Replace placeholder values before launch.

export const siteConfig = {
  name: 'Ambience Interior Factory',
  legalName: 'Ambience Interior Factory',
  tagline: 'Precision Behind Every Interior.',
  secondaryTagline: 'The production partner behind better interiors.',
  description:
    'Advanced manufacturing, CNC processing and production support for designers, architects, contractors and project teams in Thiruvananthapuram, Kerala.',
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://ambienceinterior.com',

  location: {
    line1: 'Killipalam',
    city: 'Thiruvananthapuram',
    state: 'Kerala',
    country: 'India',
    full: 'Killipalam, Thiruvananthapuram, Kerala, India',
    streetAddress: process.env.NEXT_PUBLIC_FACTORY_STREET_ADDRESS?.trim() || '',
    mapsPin: process.env.NEXT_PUBLIC_FACTORY_MAPS_URL?.trim() || '',
    mapsUrl: process.env.NEXT_PUBLIC_FACTORY_MAPS_URL?.trim() ||
      'https://www.google.com/maps/search/?api=1&query=Ambience+Interior+Factory+Killipalam+Thiruvananthapuram',
  },

  contact: {
    phone: process.env.NEXT_PUBLIC_FACTORY_PHONE?.trim() || '',
    whatsappInternational: process.env.NEXT_PUBLIC_FACTORY_WHATSAPP?.trim() || '',
    email: process.env.NEXT_PUBLIC_FACTORY_EMAIL?.trim() || '',
  },

  workingHours: [
    { day: 'Monday – Saturday', hours: '9:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],

  social: {
    instagram: process.env.NEXT_PUBLIC_FACTORY_INSTAGRAM?.trim() || '',
    facebook: process.env.NEXT_PUBLIC_FACTORY_FACEBOOK?.trim() || '',
  },

  credits: 'Website by Triads Future',
  foundedYear: '[YEAR]',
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
