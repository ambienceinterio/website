'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { MessageCircle, Calculator } from 'lucide-react';
import { buildWhatsAppLink } from '@/config/site';
import { useEstimateModal } from '@/components/site/estimate-modal-provider';

export function FloatingActions() {
  const { openModal } = useEstimateModal();
  const pathname = usePathname();
  const [showBar, setShowBar] = useState(false);
  const whatsapp = buildWhatsAppLink();
  const enquiryHref = whatsapp || '/contact#enquiry';
  const enquiryLabel = whatsapp ? 'Chat on WhatsApp' : 'Open enquiry form';

  useEffect(() => {
    const updateVisibility = () => {
      const hero = pathname === '/' ? document.getElementById('home-hero') : null;
      setShowBar(hero ? hero.getBoundingClientRect().bottom <= 0 : window.scrollY > 400);
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [pathname]);

  if (pathname === '/' && !showBar) return null;

  return (
    <div
      role="group"
      aria-label="Quick contact"
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex-col items-end gap-2 ${showBar ? 'flex' : 'hidden lg:flex'}`}
    >
      <a
        href={enquiryHref}
        target={whatsapp ? '_blank' : undefined}
        rel={whatsapp ? 'noopener noreferrer' : undefined}
        aria-label={enquiryLabel}
        title={enquiryLabel}
        className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-[#167842] text-white shadow-md transition-colors hover:bg-[#116436] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
      <Button
        type="button"
        size="icon"
        onClick={openModal}
        className="h-11 w-11 rounded-full border border-white/70 bg-primary-dark text-white shadow-md hover:bg-teal"
        aria-label="Get a free estimate"
        title="Free Estimate"
      >
        <Calculator className="h-5 w-5" aria-hidden="true" />
      </Button>
    </div>
  );
}
