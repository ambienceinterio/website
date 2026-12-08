import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AmbienceLogoProps {
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function AmbienceLogo({
  className,
  priority = false,
  sizes = '(max-width: 640px) 44px, 56px',
}: AmbienceLogoProps) {
  return (
    <span
      className={cn(
        'relative block aspect-square shrink-0 overflow-hidden rounded-full',
        className
      )}
    >
      <Image
        src="/images/ambience-logo.png"
        alt="Ambience Interior Factory Logo"
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </span>
  );
}
