'use client';

import { useState } from 'react';
import { Reveal } from '@/components/site/reveal';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ArrowUpRight, X } from 'lucide-react';

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  bio: string;
  focusAreas: string[];
  note?: string;
}

const leaders: LeaderProfile[] = [
  {
    id: 'anub-ashok',
    name: 'Anub Ashok',
    role: 'Founder & Visionary',
    initials: 'AA',
    bio: 'Anub Ashok spearheads the vision, precision manufacturing standards, and technological expansion at Ambience Interior Factory. With a commitment to elevating Kerala’s interior fabrication capabilities, he leads factory operations, advanced CNC/laser machinery investments, and strategic client partnerships across architecture and design firms.',
    focusAreas: [
      'Factory Operations & Machining Technology',
      'Advanced CNC & Laser Cutting Standards',
      'Strategic Partnerships with Architects & Designers',
      'Quality Assurance & Precision Engineering',
    ],
    note: 'Executive profile — verified background and company documentation.',
  },
  {
    id: 'arya-anub',
    name: 'Mrs. Arya Anub',
    role: 'Co-Founder',
    initials: 'AA',
    bio: 'Mrs. Arya Anub co-founded Ambience Interior Factory, guiding organizational growth, client relations, and operational workflow structuring. She ensures seamless collaboration between design teams, technical estimators, and production lines to deliver project-ready components on time.',
    focusAreas: [
      'Organizational Strategy & Workflow Structuring',
      'Client Experience & Project Coordination',
      'Material Selection & Supply Chain Management',
      'Production Planning & Team Leadership',
    ],
    note: 'Executive profile — verified background and company documentation.',
  },
];

export function LeadershipSection() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);

  return (
    <section className="border-b border-border bg-secondary/20 py-20 sm:py-28">
      <div className="container-wide">
        <Reveal>
          <div className="max-w-3xl">
            <p className="eyebrow">Leadership</p>
            <h2 className="heading-lg mt-3">The People Behind Ambience</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Dedicated to precision, innovation, and dependable production for
              architects, interior designers, and project teams.
            </p>
          </div>
        </Reveal>

        {/* Unified Leadership Unit: Single container with subtle vertical divider on desktop */}
        <Reveal delay={0.1}>
          <div className="mt-14 border border-border bg-white shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border">
              {leaders.map((person) => (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => setSelectedLeader(person)}
                  className="group relative flex flex-col p-8 sm:p-12 text-left transition-all duration-300 hover:bg-secondary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
                >
                  {/* Name and Role at Top */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold uppercase tracking-tight text-foreground transition-colors group-hover:text-teal sm:text-2xl">
                        {person.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-teal">
                        {person.role}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-white text-muted-foreground transition-all duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Short excerpt */}
                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {person.bio}
                  </p>

                  <div className="mt-6 pt-4 border-t border-border/40">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/80 group-hover:text-teal transition-colors">
                      View Full Profile →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Leadership Profile Modal Dialog */}
      <Dialog
        open={!!selectedLeader}
        onOpenChange={(open) => !open && setSelectedLeader(null)}
      >
        <DialogContent className="max-h-[92vh] w-[95vw] max-w-3xl overflow-y-auto bg-white p-0 shadow-2xl border border-border">
          {selectedLeader && (
            <div>
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-white/95 px-6 py-4 backdrop-blur-md">
                <div>
                  <DialogTitle className="text-lg font-bold uppercase tracking-tight text-foreground sm:text-xl">
                    {selectedLeader.name}
                  </DialogTitle>
                  <DialogDescription className="text-xs font-semibold uppercase tracking-[0.15em] text-teal mt-0.5">
                    {selectedLeader.role}
                  </DialogDescription>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-5">
                  <div aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full bg-secondary text-xl font-semibold text-primary-dark">
                    {selectedLeader.initials}
                  </div>
                </div>

                {/* Information */}
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      Biography
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base">
                      {selectedLeader.bio}
                    </p>

                    <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                      Focus Areas & Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selectedLeader.focusAreas.map((area, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedLeader.note && (
                    <div className="mt-8 border-t border-border/60 pt-4">
                      <p className="text-xs font-mono text-muted-foreground/60">
                        {selectedLeader.note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
