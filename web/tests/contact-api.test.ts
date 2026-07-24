import { describe, it, expect, beforeEach, vi } from 'vitest';

/**
 * The contact endpoint is the only place the public can write to.
 * These tests lock down validation, the honeypot and rate limiting —
 * the browser-side checks are UX only and must never be trusted.
 */

function post(body: unknown, ip = '1.2.3.4') {
  return new Request('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify(body),
  });
}

const valid = {
  name: 'ანა',
  phone: '555123456',
  message: 'გამარჯობა, მაინტერესებს მაგიდის დაჯავშნა.',
  consent: true,
};

let POST: (r: Request) => Promise<Response>;

beforeEach(async () => {
  vi.resetModules();
  delete process.env.SANITY_API_WRITE_TOKEN;
  ({ POST } = await import('@/app/api/contact/route'));
});

describe('validation', () => {
  it('accepts a valid message', async () => {
    const res = await POST(post(valid, 'ip-valid'));
    expect(res.status).toBe(200);
    expect((await res.json()).ok).toBe(true);
  });

  it('rejects a name shorter than 2 characters', async () => {
    const res = await POST(post({ ...valid, name: 'ა' }, 'ip-name'));
    expect(res.status).toBe(400);
    expect((await res.json()).fields).toContain('name');
  });

  it('rejects a message with neither email nor phone', async () => {
    const res = await POST(post({ ...valid, phone: '', email: '' }, 'ip-contact'));
    expect(res.status).toBe(400);
    expect((await res.json()).fields).toContain('contact');
  });

  it('accepts email only', async () => {
    const res = await POST(post({ ...valid, phone: '', email: 'ana@example.com' }, 'ip-email'));
    expect(res.status).toBe(200);
  });

  it('rejects a message shorter than 10 characters', async () => {
    const res = await POST(post({ ...valid, message: 'გამარჯობა' }, 'ip-msg'));
    expect(res.status).toBe(400);
    expect((await res.json()).fields).toContain('message');
  });

  it('rejects a missing consent checkbox', async () => {
    const res = await POST(post({ ...valid, consent: false }, 'ip-consent'));
    expect(res.status).toBe(400);
    expect((await res.json()).fields).toContain('consent');
  });

  it('rejects an over-long message', async () => {
    const res = await POST(post({ ...valid, message: 'x'.repeat(4001) }, 'ip-long'));
    expect(res.status).toBe(400);
    expect((await res.json()).fields).toContain('length');
  });

  it('reports every invalid field at once', async () => {
    const res = await POST(post({ name: '', message: '', consent: false }, 'ip-all'));
    const json = await res.json();
    expect(json.fields).toEqual(expect.arrayContaining(['name', 'contact', 'message', 'consent']));
  });

  it('rejects a malformed JSON body', async () => {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: { 'x-forwarded-for': 'ip-bad' },
      body: 'not json',
    });
    expect((await POST(req)).status).toBe(400);
  });
});

describe('honeypot', () => {
  it('silently drops a submission with the hidden field filled', async () => {
    const res = await POST(post({ ...valid, company: 'spam-bot' }, 'ip-hp'));
    expect(res.status).toBe(200);
    expect((await res.json()).stored).toBeUndefined();
  });

  it('drops bots before validation, so invalid bot input still looks fine', async () => {
    const res = await POST(post({ name: '', message: '', company: 'bot' }, 'ip-hp2'));
    expect(res.status).toBe(200);
  });
});

describe('rate limiting', () => {
  it('allows 5 messages then blocks the 6th from the same IP', async () => {
    const ip = 'ip-flood';
    for (let i = 0; i < 5; i++) {
      expect((await POST(post(valid, ip))).status).toBe(200);
    }
    const blocked = await POST(post(valid, ip));
    expect(blocked.status).toBe(429);
  });

  it('does not penalise a different IP', async () => {
    const ip = 'ip-flood-a';
    for (let i = 0; i < 6; i++) await POST(post(valid, ip));
    expect((await POST(post(valid, 'ip-flood-b'))).status).toBe(200);
  });
});

describe('storage', () => {
  it('reports stored:false when no write token is configured', async () => {
    const res = await POST(post(valid, 'ip-store'));
    expect((await res.json()).stored).toBe(false);
  });
});
