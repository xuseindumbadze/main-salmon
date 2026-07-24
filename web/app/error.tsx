'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { WaveRule } from '@/components/Ornaments';

/**
 * Shown when a page throws at runtime (a 500 from the visitor's point of view).
 * Keeps the visitor on a branded page with a way forward instead of a blank screen.
 */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // In production this is where an error reporter (e.g. Sentry) would go.
    console.error('[page error]', error);
  }, [error]);

  return (
    <section className="section">
      <div className="wrap notfound">
        <div className="code">500</div>
        <h1>რაღაც შეფერხდა</h1>
        <WaveRule center />
        <p style={{ maxWidth: '48ch', margin: '0 auto 32px', color: 'var(--text-muted)' }}>
          გვერდის ჩატვირთვისას მოხდა შეცდომა. სცადეთ ხელახლა — თუ პრობლემა გრძელდება,
          დაგვირეკეთ და სიამოვნებით დაგეხმარებით.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={reset}>ხელახლა ცდა</button>
          <Link className="btn btn-outline" href="/">მთავარი გვერდი</Link>
          <a className="btn btn-outline" href="tel:+995575777725">დარეკვა</a>
        </div>
      </div>
    </section>
  );
}
