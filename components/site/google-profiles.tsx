import { ArrowUpRight } from 'lucide-react';

export const profiles = [
  { id: 'factory', name: 'Ambience Interior Factory', detail: 'Modular Interiors & CNC Works', url: 'https://share.google/4y3dP4heNRv07wNEE' },
  { id: 'hub', name: 'Ambience CNC Laser Cutting Hub', detail: 'CNC & laser cutting', url: 'https://share.google/D3rqY44swQbDDT4AF' },
] as const;

export function GoogleProfiles() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {profiles.map(profile => (
        <a key={profile.id} href={profile.url} target="_blank" rel="noopener noreferrer"
          className="group flex flex-col rounded-2xl border border-border bg-white p-6 text-left text-charcoal transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-primary">
          <span className="text-lg font-semibold tracking-tight">{profile.name}</span>
          <span className="mb-5 mt-1 text-sm text-muted-foreground">{profile.detail}</span>
          <span className="mt-auto inline-flex items-center gap-2 self-start rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white group-hover:bg-primary-dark">
            View reviews on Google <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </a>
      ))}
    </div>
  );
}
