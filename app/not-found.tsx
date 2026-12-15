import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Factory } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-brand-wash py-20">
      <div className="container-wide max-w-2xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-primary text-white">
          <Factory className="h-8 w-8" />
        </span>
        <p className="mt-8 text-7xl font-semibold tracking-tight tabular-nums text-brand-blue sm:text-8xl">
          404
        </p>
        <h1 className="heading-md mt-4">Lost in Production?</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild className="bg-primary text-white hover:bg-primary-dark">
            <Link href="/">
              Back Home
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-foreground/20">
            <Link href="/products">Explore Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
