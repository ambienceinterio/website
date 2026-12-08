'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { buildMailtoLink, buildWhatsAppLink } from '@/config/site';

export function EnquiryActions({ getMessage }: { getMessage: () => string | null }) {
  const [draft, setDraft] = useState('');
  const [feedback, setFeedback] = useState('');
  const whatsapp = buildWhatsAppLink();
  const email = buildMailtoLink();

  async function copyEnquiry() {
    const message = getMessage();
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setDraft('');
      setFeedback('Enquiry copied.');
    } catch {
      setDraft(message);
      setFeedback('Select and copy your enquiry below.');
    }
  }

  return (
    <div className="space-y-3 border-t border-border pt-5">
      {!whatsapp && !email && (
        <p className="text-sm text-muted-foreground">Online delivery is currently unavailable. You can prepare and copy your enquiry here.</p>
      )}
      <div className="flex flex-wrap gap-3">
        {whatsapp && <Button type="button" onClick={() => {
          const message = getMessage();
          if (message) window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
        }}>Send via WhatsApp</Button>}
        {email && <Button type="button" onClick={() => {
          const message = getMessage();
          if (message) window.location.href = buildMailtoLink(message);
        }}>Send via Email</Button>}
        <Button type="button" variant={whatsapp || email ? 'outline' : 'default'} onClick={copyEnquiry}>Copy enquiry</Button>
      </div>
      {feedback && <p role="status" className="text-sm">{feedback}</p>}
      {draft && <Textarea aria-label="Enquiry text" value={draft} rows={7} readOnly />}
    </div>
  );
}
