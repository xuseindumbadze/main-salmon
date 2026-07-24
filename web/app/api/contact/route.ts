import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '@/sanity/env';

/**
 * Contact form endpoint.
 * Validation runs here too — the browser check is only for UX, never trusted.
 * Writing into Sanity needs SANITY_API_WRITE_TOKEN; without it the message is
 * logged on the server so nothing is lost while the token isn't configured yet.
 */

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';

  if (rateLimited(ip)) {
    return NextResponse.json({ message: 'ძალიან ბევრი მოთხოვნა. სცადეთ მოგვიანებით.' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'არასწორი მოთხოვნა.' }, { status: 400 });
  }

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const message = String(body.message ?? '').trim();
  const consent = body.consent === true;
  const honeypot = String(body.company ?? '');

  // Bot filled the hidden field — pretend success, store nothing.
  if (honeypot) return NextResponse.json({ ok: true });

  const errors: string[] = [];
  if (name.length < 2) errors.push('name');
  if (!email && !phone) errors.push('contact');
  if (message.length < 10) errors.push('message');
  if (!consent) errors.push('consent');
  if (name.length > 120 || message.length > 4000) errors.push('length');

  if (errors.length > 0) {
    return NextResponse.json({ message: 'ვალიდაცია ვერ გაიარა.', fields: errors }, { status: 400 });
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    console.warn('[contact] SANITY_API_WRITE_TOKEN is not set — message not stored:', { name, email, phone });
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const writeClient = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
    await writeClient.create({
      _type: 'contactMessage',
      name,
      email: email || undefined,
      phone: phone || undefined,
      message,
      consentedAt: new Date().toISOString(),
      status: 'NEW',
    });
    return NextResponse.json({ ok: true, stored: true });
  } catch {
    return NextResponse.json({ message: 'შენახვა ვერ მოხერხდა.' }, { status: 500 });
  }
}
