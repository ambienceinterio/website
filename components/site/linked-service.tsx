'use client';

import { useEffect } from 'react';

export function LinkedService() {
  useEffect(() => {
    function openService() {
      const id = window.location.hash.slice(1);
      const item = document.getElementById(id);
      if (item?.dataset.service !== undefined) {
        item.querySelector<HTMLButtonElement>('button[aria-expanded="false"]')?.click();
      }
    }
    openService();
    window.addEventListener('hashchange', openService);
    return () => window.removeEventListener('hashchange', openService);
  }, []);
  return null;
}
