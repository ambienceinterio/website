'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { EnquiryActions } from '@/components/site/enquiry-actions';
import { services } from '@/data/services';

interface EstimateModalContextValue {
  openModal: () => void;
  closeModal: () => void;
}

const EstimateModalContext = createContext<EstimateModalContextValue | null>(null);

export function useEstimateModal() {
  const ctx = useContext(EstimateModalContext);
  if (!ctx) throw new Error('useEstimateModal must be used within EstimateModalProvider');
  return ctx;
}

interface FormState {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  projectType: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  company: '',
  phone: '',
  email: '',
  service: '',
  projectType: '',
  message: '',
};

export function EstimateModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.service) e.service = 'Please select a service';
    if (!form.message.trim()) e.message = 'Please describe your project';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const buildMessage = (): string => {
    return [
      'New Estimate Request — Ambience Interior Factory',
      '',
      `Name: ${form.name}`,
      form.company ? `Company: ${form.company}` : '',
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : '',
      `Service: ${form.service}`,
      form.projectType ? `Project Type: ${form.projectType}` : '',
      '',
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <EstimateModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-2xl overflow-y-auto p-0">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-white px-6 py-4">
            <div>
              <DialogTitle className="text-xl font-semibold tracking-tight">
                Get a Free Estimate
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground">
                Share your project details. Send via WhatsApp or email — no data is stored on this site.
              </DialogDescription>
            </div>
          </div>

          <div className="space-y-5 px-6 py-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="est-name">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="est-name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p className="text-xs text-destructive">{errors.name}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-company">Company</Label>
                <Input
                  id="est-company"
                  value={form.company}
                  onChange={(e) => update('company', e.target.value)}
                  placeholder="Company / studio name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-phone">
                  Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="est-phone"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="Your phone number"
                  aria-invalid={!!errors.phone}
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-email">Email</Label>
                <Input
                  id="est-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="Your email address"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-service">
                  Service <span className="text-destructive">*</span>
                </Label>
                <Select value={form.service} onValueChange={(v) => update('service', v)}>
                  <SelectTrigger id="est-service" aria-invalid={!!errors.service}>
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((s) => (
                      <SelectItem key={s.slug} value={s.name}>
                        {s.name}
                      </SelectItem>
                    ))}
                    <SelectItem value="Other">Other / Multiple</SelectItem>
                  </SelectContent>
                </Select>
                {errors.service && (
                  <p className="text-xs text-destructive">{errors.service}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="est-project-type">Project Type</Label>
                <Select
                  value={form.projectType}
                  onValueChange={(v) => update('projectType', v)}
                >
                  <SelectTrigger id="est-project-type">
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Residential">Residential</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Hospitality">Hospitality</SelectItem>
                    <SelectItem value="Retail">Retail</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="est-message">
                Message <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="est-message"
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Describe your project requirements, dimensions, materials, timeline..."
                rows={4}
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p className="text-xs text-destructive">{errors.message}</p>
              )}
            </div>

            <EnquiryActions getMessage={() => validate() ? buildMessage() : null} />
          </div>
        </DialogContent>
      </Dialog>
    </EstimateModalContext.Provider>
  );
}
