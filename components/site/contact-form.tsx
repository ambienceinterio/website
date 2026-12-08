'use client';

import { useState } from 'react';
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
import { Reveal } from '@/components/site/reveal';
import { EnquiryActions } from '@/components/site/enquiry-actions';
import { services } from '@/data/services';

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

export function ContactFormClient() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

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
      'New Enquiry — Ambience Interior Factory',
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
    <section id="enquiry" className="scroll-mt-24 border-b border-border bg-secondary/20 py-16 sm:py-24">
      <div className="container-wide max-w-3xl">
        <Reveal>
          <p className="eyebrow">Enquiry Form</p>
          <h2 className="heading-md mt-3">Send Us an Enquiry</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Fill in your project details below. When ready, send via WhatsApp or
            email — your enquiry will open in the respective app. No data is
            stored on this website.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 space-y-5 border border-border bg-white p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cf-name">
                  Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="cf-name"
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
                <Label htmlFor="cf-company">Company</Label>
                <Input
                  id="cf-company"
                  value={form.company}
                  onChange={(e) => update('company', e.target.value)}
                  placeholder="Company / studio name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cf-phone">
                  Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="cf-phone"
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
                <Label htmlFor="cf-email">Email</Label>
                <Input
                  id="cf-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="Your email address"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cf-service">
                  Service <span className="text-destructive">*</span>
                </Label>
                <Select value={form.service} onValueChange={(v) => update('service', v)}>
                  <SelectTrigger id="cf-service" aria-invalid={!!errors.service}>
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
                <Label htmlFor="cf-project-type">Project Type</Label>
                <Select
                  value={form.projectType}
                  onValueChange={(v) => update('projectType', v)}
                >
                  <SelectTrigger id="cf-project-type">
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
              <Label htmlFor="cf-message">
                Message <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="cf-message"
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                placeholder="Describe your project requirements, dimensions, materials, timeline..."
                rows={5}
                aria-invalid={!!errors.message}
              />
              {errors.message && (
                <p className="text-xs text-destructive">{errors.message}</p>
              )}
            </div>

            <EnquiryActions getMessage={() => validate() ? buildMessage() : null} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
