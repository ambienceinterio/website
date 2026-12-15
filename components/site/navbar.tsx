'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ArrowRight, Menu, ChevronDown } from 'lucide-react';
import { AmbienceLogo } from '@/components/site/ambience-logo';
import { products } from '@/data/products';
import { services } from '@/data/services';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products', hasMega: true },
  { href: '/services', label: 'Services', hasMega: true },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const productGroups = [
  { category: 'Architectural', label: 'Architectural Elements' },
  { category: 'Interior', label: 'Interior Fittings' },
  { category: 'Components', label: 'Custom Fabrication' },
].map(({ category, label }) => ({
  label,
  items: products.filter((product) => product.category === category),
}));

const serviceGroups = [
  { label: 'Cutting & Routing', slugs: ['panel-sheet-cutting', 'non-metal-cnc-router-cutting', 'metal-fiber-laser-cutting'] },
  { label: 'Finishing & Assembly', slugs: ['mica-lamination-pressing', 'edge-banding', 'mini-fixing'] },
  { label: 'Planning & Site Support', slugs: ['site-visit', 'cutting-list-preparation', 'material-quality-assessment'] },
].map(({ label, slugs }) => ({
  label,
  items: services.filter(({ slug }) => slugs.includes(slug)),
}));

const menuContent = {
  products: { groups: productGroups, itemPrefix: '/products/' },
  services: { groups: serviceGroups, itemPrefix: '/services/' },
};

type MenuType = keyof typeof menuContent;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const solid = pathname !== '/' || scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  return (
    <header
      className={cn(
        'inset-x-0 top-0 z-50 transition-all duration-300',
        pathname === '/' ? 'fixed' : 'sticky',
        solid
          ? 'border-b border-border/60 bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <nav className="container-wide relative flex h-16 items-center justify-between lg:h-20">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Ambience Interior Factory — Home"
        >
          <AmbienceLogo className="h-14 w-14" priority />
          <span
            className={cn(
              'hidden flex-col leading-none transition-colors duration-300 sm:flex md:hidden lg:flex',
              solid ? 'text-foreground' : 'text-white'
            )}
          >
            <span className="text-base font-semibold tracking-tight">
              Ambience
            </span>
            <span
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-300',
                solid ? 'text-muted-foreground' : 'text-white/60'
              )}
            >
              Interior Factory
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center md:flex lg:gap-1">
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="lg:relative"
              onMouseEnter={() =>
                link.hasMega ? setOpenMega(link.label) : undefined
              }
              onMouseLeave={() => setOpenMega(null)}
              onFocus={() => link.hasMega && setOpenMega(link.label)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenMega(null);
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape' && openMega === link.label) {
                  event.currentTarget.querySelector('a')?.focus();
                  setOpenMega(null);
                }
              }}
            >
              <Link
                href={link.href}
                aria-expanded={link.hasMega ? openMega === link.label : undefined}
                className={cn(
                  'flex items-center gap-1 px-2.5 py-2 text-sm lg:px-4 font-medium transition-colors',
                  link.hasMega && 'cursor-default',
                  solid
                    ? 'text-foreground/80 hover:text-teal'
                    : 'text-white/80 hover:text-white'
                )}
              >
                {link.label}
                {link.hasMega && (
                  <ChevronDown className="h-3.5 w-3.5 opacity-50" />
                )}
              </Link>

              {/* Mega menu */}
              {link.hasMega && openMega === link.label && (
                <GroupedMenu type={link.label === 'Products' ? 'products' : 'services'} onNavigate={() => setOpenMega(null)} />
              )}
            </div>
          ))}
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <Button
            asChild
            className={cn(
              'border px-3 text-sm font-semibold transition-colors sm:px-5',
              solid
                ? 'border-transparent bg-primary-dark text-white hover:bg-teal'
                : 'border-white/50 bg-black/25 text-white backdrop-blur-sm hover:bg-black/50'
            )}
            size="default"
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>

          {/* Mobile menu trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'md:hidden transition-colors',
                  solid ? 'text-foreground' : 'text-white'
                )}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="w-full overflow-y-auto border-l p-0 sm:max-w-sm"
            >
              <SheetTitle className="sr-only">Site navigation</SheetTitle>
              <MobileNav />
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

function GroupedMenu({ type, onNavigate }: { type: MenuType; onNavigate: () => void }) {
  const { groups, itemPrefix } = menuContent[type];

  return (
    <div className="absolute left-1/2 top-full z-50 w-[min(46rem,calc(100vw_-_2rem))] -translate-x-1/2 pt-3">
      <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-border bg-white p-5 shadow-xl shadow-foreground/15">
        <div className="grid grid-cols-3 gap-4">
          {groups.map(({ label, items }, index) => (
            <div key={label} className="flex min-w-0 flex-col rounded-xl bg-secondary/60 p-2.5">
              <p className="px-2 pb-2 pt-1 text-xs font-semibold text-primary-dark">{label}</p>
              <ul className="space-y-0.5">
                {items.map(({ slug, name }) => (
                  <li key={slug}>
                    <Link
                      href={itemPrefix + slug}
                      onClick={onNavigate}
                      className="group flex min-h-9 items-center justify-between gap-1 rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-white hover:text-primary-dark focus-visible:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-dark"
                    >
                      {name}
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-primary-dark opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
              {index === groups.length - 1 && (
                <Link
                  href={`/${type}`}
                  onClick={onNavigate}
                  className="mt-auto inline-flex min-h-10 items-center justify-between gap-2 rounded-md px-2 py-2 text-sm font-semibold text-primary-dark underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-dark"
                >
                  View all {type}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileNav() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <span className="flex items-center gap-2">
          <AmbienceLogo className="h-11 w-11" />
          <span className="text-base font-semibold">Ambience</span>
        </span>
        <SheetClose asChild>
          <Button variant="ghost" size="icon" aria-label="Close menu">
            <span className="text-lg">✕</span>
          </Button>
        </SheetClose>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        <nav className="space-y-1">
          <SheetClose asChild>
            <Link
              href="/"
              className="block py-3 text-base font-medium text-foreground"
            >
              Home
            </Link>
          </SheetClose>

          <Accordion type="multiple" className="border-b-0">
            {(['products', 'services'] as const).map((type) => (
              <AccordionItem value={type} key={type} className="border-b border-border">
                <AccordionTrigger className="py-3 text-base font-medium">
                  {type === 'products' ? 'Products' : 'Services'}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pb-2">
                    {menuContent[type].groups.map(({ label, items }) => (
                      <div key={label} className="rounded-xl bg-secondary/60 px-3 py-2">
                        <p className="py-1 text-xs font-semibold text-primary-dark">{label}</p>
                        <ul>
                          {items.map(({ slug, name }) => (
                            <li key={slug}>
                              <SheetClose asChild>
                                <Link href={menuContent[type].itemPrefix + slug} className="flex min-h-10 items-center rounded-md py-2 text-sm text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-dark">
                                  {name}
                                </Link>
                              </SheetClose>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <SheetClose asChild>
                      <Link href={`/${type}`} className="flex min-h-10 items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-semibold text-primary-dark underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-dark">
                        View all {type} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    </SheetClose>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <SheetClose asChild>
            <Link
              href="/about"
              className="block py-3 text-base font-medium text-foreground"
            >
              About
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/contact"
              className="block py-3 text-base font-medium text-foreground"
            >
              Contact
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/blog"
              className="block py-3 text-base font-medium text-foreground"
            >
              Blog
            </Link>
          </SheetClose>
          <SheetClose asChild>
            <Link
              href="/faq"
              className="block py-3 text-base font-medium text-foreground"
            >
              FAQ
            </Link>
          </SheetClose>
        </nav>
      </div>

      <div className="border-t border-border p-5">
        <SheetClose asChild>
          <Button asChild className="w-full bg-primary-dark text-white hover:bg-teal">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </SheetClose>
      </div>
    </div>
  );
}
