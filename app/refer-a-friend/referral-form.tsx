'use client';

import { useRef } from 'react';
import { EnquiryActions } from '@/components/site/enquiry-actions';
import { Input } from '@/components/ui/input';

export function ReferralForm() {
  const form = useRef<HTMLFormElement>(null);
  function message() {
    if (!form.current?.reportValidity()) return null;
    const lines = ['Project referral'];
    new FormData(form.current).forEach((value, key) => {
      if (String(value).trim()) lines.push(key + ': ' + String(value).trim());
    });
    return lines.join('\n');
  }
  return (
    <form ref={form} onSubmit={e => e.preventDefault()} className="site-card space-y-4 bg-white p-6 text-foreground">
      {['Your name', 'Your phone', 'Your email', 'Friend’s name', 'Friend’s phone', 'Friend’s email'].map(label => {
        const email = label.endsWith('email');
        const phone = label.endsWith('phone');
        return <label key={label} className="block text-sm font-medium">
          {label}{email && ' (optional)'}
          <Input className="mt-1" name={label} required={!email} maxLength={100}
            pattern={phone ? '\\+?[0-9 ]{7,20}' : email ? undefined : '.*\\S.*'}
            type={email ? 'email' : phone ? 'tel' : 'text'} />
        </label>;
      })}
      <label className="flex items-start gap-2 text-sm"><input className="mt-1" type="checkbox" required /> I have permission to share these details with Ambience for a project enquiry.</label>
      <p className="text-sm text-muted-foreground">Review and send the introduction in your WhatsApp or email app.</p>
      <EnquiryActions getMessage={message} />
    </form>
  );
}
