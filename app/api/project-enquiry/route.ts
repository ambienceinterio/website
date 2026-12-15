import { NextResponse } from 'next/server';
import { siteConfig } from '@/config/site';

export async function POST(request: Request) {
  const fail = (status: number, error: string) => NextResponse.json({ error }, { status });
  if (request.headers.get('x-enquiry') !== 'project' ||
      !request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) {
    return fail(400, 'invalid');
  }
  if (Number(request.headers.get('content-length')) > 25000) return fail(413, 'invalid');
  const raw = await request.text();
  if (raw.length > 25000) return fail(413, 'invalid');
  const fields = new URLSearchParams(raw);
  const read = (key: string) => fields.get(key)?.trim() || '';
  const name = read('name');
  const phone = read('phone');
  const email = read('email');
  const project = read('project');
  const details = read('details');
  if (read('bot-field') || !name || [name, phone, email, project].some(
    value => value.length > 120 || /[\r\n]/.test(value)
  ) || !/^\+?(?:[0-9] *){7,15}$/.test(phone) ||
    (email && !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) || details.length > 1500) {
    return fail(400, 'invalid');
  }

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_FROM?.trim();
  if (!key || !from) return fail(503, 'unconfigured');

  const text = [
    'New project enquiry', 'Name: ' + name, 'Phone: ' + phone,
    email && 'Email: ' + email, project && 'Project: ' + project,
    details && 'Details: ' + details,
  ].filter(Boolean).join('\n');
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [siteConfig.contact.email], subject: 'New project enquiry from Ambience website',
        text, reply_to: email || undefined,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (result.ok && (await result.json()).id) return NextResponse.json({ accepted: true });
  } catch {
    // Avoid logging visitor data or provider credentials.
  }
  return fail(502, 'delivery');
}
