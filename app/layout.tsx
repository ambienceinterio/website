import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { FloatingActions } from '@/components/site/floating-actions';
import { EstimateModalProvider } from '@/components/site/estimate-modal-provider';
import { siteConfig } from '@/config/site';
import { factoryPhoto, homeDescription, homeTitle, indexable } from '@/config/seo';
import { FactoryStructuredData } from '@/components/site/structured-data';

const inter = localFont({ src: './fonts/inter-latin.woff2', weight: '100 900', display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: { icon: { url: '/favicon.ico', type: 'image/x-icon', sizes: '16x16 32x32 48x48' } },
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: homeDescription,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.name,
    images: [{ url: factoryPhoto, alt: 'Ambience Interior Factory production floor' }],
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: homeDescription,
  },
  twitter: {
    card: 'summary_large_image',
    images: [factoryPhoto],
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: homeDescription,
  },
  robots: {
    index: indexable,
    follow: indexable,
    ...(indexable && { 'max-image-preview': 'large' as const }),
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    ...(process.env.BING_SITE_VERIFICATION && {
      other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION },
    }),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={inter.variable}>
      <body className="font-sans antialiased">
        <FactoryStructuredData />
        <EstimateModalProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingActions />
        </EstimateModalProvider>
      </body>
    </html>
  );
}
