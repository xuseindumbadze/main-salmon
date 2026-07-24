'use client';

import { useState } from 'react';

type Errors = Partial<Record<'name' | 'contact' | 'message' | 'consent', boolean>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const consent = data.get('consent') === 'on';
    const company = String(data.get('company') ?? ''); // honeypot

    if (company) return; // silently drop bots

    const next: Errors = {};
    if (name.length < 2) next.name = true;
    if (!email && !phone) next.contact = true;
    if (message.length < 10) next.message = true;
    if (!consent) next.consent = true;

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus({ kind: 'err', text: 'შეავსეთ მონიშნული ველები და სცადეთ ხელახლა.' });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message, consent, company }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message ?? 'error');
      setStatus({ kind: 'ok', text: 'შეტყობინება მიღებულია. მადლობა — მალე დაგიკავშირდებით.' });
      form.reset();
    } catch {
      setStatus({
        kind: 'err',
        text: 'გაგზავნა ვერ მოხერხდა. სცადეთ მოგვიანებით ან დაგვირეკეთ.',
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {status && (
        <div className="form-status" data-kind={status.kind} role="status" aria-live="polite">
          {status.text}
        </div>
      )}

      <div className="field" data-invalid={errors.name}>
        <label htmlFor="name">სახელი</label>
        <input id="name" name="name" type="text" autoComplete="name" />
        <span className="err">მიუთითეთ სახელი (მინიმუმ 2 სიმბოლო).</span>
      </div>

      <div className="field" data-invalid={errors.contact}>
        <label htmlFor="email">ელფოსტა</label>
        <input id="email" name="email" type="email" autoComplete="email" />
        <label htmlFor="phone" style={{ marginTop: 8 }}>ტელეფონი</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
        <span className="err">მიუთითეთ ელფოსტა ან ტელეფონი — ერთ-ერთი მაინც.</span>
      </div>

      <div className="field" data-invalid={errors.message}>
        <label htmlFor="message">შეტყობინება</label>
        <textarea id="message" name="message" />
        <span className="err">შეტყობინება მოკლეა (მინიმუმ 10 სიმბოლო).</span>
      </div>

      <div className="field" data-invalid={errors.consent}>
        <label className="check">
          <input type="checkbox" name="consent" />
          <span>ვეთანხმები ჩემი მონაცემების დამუშავებას შეტყობინებაზე პასუხის გასაცემად.</span>
        </label>
        <span className="err">გთხოვთ, დაეთანხმოთ მონაცემების დამუშავებას.</span>
      </div>

      {/* honeypot — hidden from people, filled by bots */}
      <input className="hp" type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div>
        <button className="btn btn-primary" type="submit" disabled={sending}>
          {sending ? 'იგზავნება…' : 'შეტყობინების გაგზავნა'}
        </button>
      </div>
    </form>
  );
}
