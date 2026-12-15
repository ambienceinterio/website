'use client';

import { useState } from 'react';
import { photos, rooms } from '@/data/completed-work';
import { Gallery } from '@/components/site/gallery';

const highlights = [79, 70, 87, 100, 77];
const all = Array.from(new Set([...highlights, ...Object.values(rooms).flat()]));
const collections: Record<string, number[]> = { All: all, ...rooms };

export function CompletedWork() {
  const [room, setRoom] = useState('All');
  const [expanded, setExpanded] = useState(false);
  const items = photos(collections[room]);
  const preview = room === 'All' && !expanded;

  return (
    <section id="completed-work" aria-labelledby="work-title" className="bg-brand-wash py-16 sm:py-24">
      <div className="container-wide">
        <p className="eyebrow">Project gallery</p>
        <h2 id="work-title" className="heading-lg mt-3">Latest completed work</h2>
        <div role="group" aria-label="Filter photos by space" className="my-7 flex flex-wrap gap-2">
          {Object.keys(collections).map(label => (
            <button key={label} type="button" aria-pressed={room === label}
              onClick={() => { setRoom(label); setExpanded(false); }}
              className="rounded-full border border-border bg-white px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white">
              {label}
            </button>
          ))}
        </div>
        <Gallery key={room} items={items} preview={preview} />
        {preview && (
          <button type="button" className="site-action mx-auto mt-7 flex w-fit" onClick={() => setExpanded(true)}>
            View all {items.length} photos
          </button>
        )}
      </div>
    </section>
  );
}
