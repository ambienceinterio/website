'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { usePathname } from 'next/navigation';
import { CheckCircle2, Mail, Phone, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';

interface EstimateModalContextValue {
  openModal: () => void;
}

const EstimateModalContext = createContext<EstimateModalContextValue | null>(null);

export function useEstimateModal() {
  const ctx = useContext(EstimateModalContext);
  if (!ctx) throw new Error('useEstimateModal must be used within EstimateModalProvider');
  return ctx;
}


export function EstimateModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const opener = React.useRef<HTMLElement | null>(null);
  const seen = React.useRef(false);
  const path = usePathname();

  const openModal = useCallback(() => {
    setStatus(previous => previous === 'sent' ? 'idle' : previous);
    seen.current = true;
    try { sessionStorage.setItem('ambience-estimate-seen', '1'); } catch {}
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  React.useEffect(() => {
    if (path !== '/' || seen.current) return;
    try { if (sessionStorage.getItem('ambience-estimate-seen')) return; } catch {}
    function cleanup() {
      window.clearTimeout(deadline);
      document.removeEventListener('visibilitychange', tryOpen);
    }
    function tryOpen() {
      if (seen.current) return cleanup();
      if (document.hidden || document.activeElement !== document.body ||
          document.querySelector('[role="dialog"]') || window.location.hash) return;
      cleanup();
      openModal();
    }
    const deadline = window.setTimeout(() => {
      document.addEventListener('visibilitychange', tryOpen);
      tryOpen();
    }, 10_000);
    return cleanup;
  }, [path, openModal]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const body = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => body.set(key, String(value).trim()));
    setStatus('sending');
    try {
      const response = await fetch('/api/project-enquiry', {
        method: 'POST',
        body,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'X-Enquiry': 'project' },
      });
      const result = await response.json();
      if (result.error === 'unconfigured') {
        // Preserve existing Netlify Forms deployments until email is configured.
        const fallback = await fetch('/project-enquiry.html', { method: 'POST', body });
        if (!fallback.ok || (await fallback.text()).includes('data-enquiry-definition')) {
          setError('Online enquiries are unavailable. Please call ' + siteConfig.contact.phone + '.');
          setStatus('error');
          return;
        }
      } else if (!response.ok || result.accepted !== true) {
        setError(result.error === 'invalid' ? 'Please check your contact details.' :
          'We couldn’t send your enquiry. Please try again or call ' + siteConfig.contact.phone + '.');
        setStatus('error');
        return;
      }
      setDraft({});
      setStatus('sent');
    } catch {
      setError('We couldn’t confirm submission. Please check your connection and try again.');
      setStatus('error');
    }
  }

  return (
    <EstimateModalContext.Provider value={{ openModal }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onOpenAutoFocus={event => {
            event.preventDefault();
            document.getElementById('estimate-heading')?.focus();
          }}
          onCloseAutoFocus={event => {
            event.preventDefault();
            opener.current?.focus({ preventScroll: true });
          }}
          className="block max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[460px] overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-2xl sm:rounded-3xl [&>button]:right-3 [&>button]:top-3 [&>button]:grid [&>button]:h-10 [&>button]:w-10 [&>button]:place-items-center [&>button]:rounded-full [&>button]:bg-white [&>button]:text-charcoal [&>button]:opacity-100"
        >
          <div className="max-h-[92dvh] overflow-y-auto overscroll-contain">
            <div className="px-5 pb-1 pr-14 pt-6 sm:pl-8">
              <DialogTitle className="text-2xl font-semibold tracking-tight text-charcoal">
                <span tabIndex={-1} id="estimate-heading" className="outline-none">Tell us about your project</span>
              </DialogTitle>
              <DialogDescription className="sr-only">Share your contact details for a call from our team.</DialogDescription>
            </div>
            {status === 'sent' ? (
              <div role="status" className="space-y-3 px-6 py-7 sm:px-8">
                <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden="true" />
                <p>Thank you. Your enquiry has been submitted.</p>
                <Button className="w-full rounded-xl" onClick={() => setOpen(false)}>Done</Button>
              </div>
            ) : (
            <form name="project-enquiry" method="post" action="/project-enquiry.html" onSubmit={submit}
              onChange={event => {
                const { name, value } = event.target as HTMLInputElement;
                setDraft(prev => ({ ...prev, [name]: value }));
              }}
              className="px-5 pb-6 pt-4 sm:px-8">
              <input type="hidden" name="form-name" value="project-enquiry" />
              <input type="text" name="bot-field" hidden tabIndex={-1} autoComplete="off" />
              <fieldset className="min-w-0 space-y-3" disabled={status === 'sending'}>
              {[
                { name: 'name', label: 'Full name', type: 'text', hint: 'Your full name', Icon: UserRound },
                { name: 'phone', label: 'Phone number', type: 'tel', hint: '+91 98765 43210', Icon: Phone },
                { name: 'email', label: 'Email', type: 'email', hint: 'you@example.com', Icon: Mail },
              ].map(({ name, label, type, hint, Icon }) => (
                <div key={label} className="space-y-1.5">
                  <Label htmlFor={'est-' + name}>{label}{type === 'email' && <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span>}</Label>
                  <div className="relative">
                    <Icon aria-hidden="true" className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-primary" />
                    <Input id={'est-' + name} name={name} defaultValue={draft[name]} required={type !== 'email'}
                      autoComplete={type === 'text' ? 'name' : type} type={type} placeholder={hint} maxLength={120}
                      pattern={type === 'tel' ? '\\+?(?:[0-9] *){7,15}' : type === 'text' ? '.*\\S.*' : undefined}
                      title={type === 'tel' ? 'Use 7 to 15 digits, with optional spaces and country code' : undefined}
                      className="h-11 rounded-xl bg-slate-50 pl-10 text-base sm:text-sm" />
                  </div>
                </div>
              ))}
              <div className="space-y-1.5">
                <Label htmlFor="est-project">Project <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span></Label>
                <Input id="est-project" name="project" maxLength={120} defaultValue={draft.project}
                  className="h-11 rounded-xl bg-slate-50 text-base sm:text-sm" placeholder="e.g. Modular kitchen or CNC cutting" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-details">Project details <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span></Label>
                <Textarea id="est-details" name="details" defaultValue={draft.details} maxLength={1500}
                  placeholder="Dimensions, materials or timeline" rows={3} className="rounded-xl bg-slate-50 text-base sm:text-sm" />
              </div>
              {status === 'error' && (
                <p role="alert" className="text-sm text-destructive">{error}</p>
              )}
              <Button type="submit" className="h-12 w-full rounded-xl text-base" disabled={status === 'sending'}>
                {status === 'sending' ? 'Submitting…' : 'Submit'}
              </Button>
              </fieldset>
            </form>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </EstimateModalContext.Provider>
  );
}
