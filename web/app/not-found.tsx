import Link from 'next/link';
import { WaveRule } from '@/components/Ornaments';

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap notfound">
        <div className="code">404</div>
        <h1>გვერდი ვერ მოიძებნა</h1>
        <WaveRule center />
        <p style={{ maxWidth: '46ch', margin: '0 auto 32px', color: 'var(--text-muted)' }}>
          შესაძლოა ბმული შეიცვალა ან გვერდი წაიშალა. დაბრუნდით მთავარზე ან იხილეთ მენიუ.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn btn-primary" href="/">მთავარი გვერდი</Link>
          <Link className="btn btn-outline" href="/menu">მენიუ</Link>
        </div>
      </div>
    </section>
  );
}
