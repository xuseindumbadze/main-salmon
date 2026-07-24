/** The signature ornament: a single thin gold rule with a subtle wave in the middle. */
export function WaveRule({ center = false }: { center?: boolean }) {
  return (
    <span className={`rule-wave${center ? ' center' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 132 12" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 6h34" />
        <path d="M40 6c2-3 4-3 6 0s4 3 6 0 4-3 6 0 4 3 6 0 4-3 6 0 4 3 6 0 4-3 6 0" />
        <path d="M98 6h34" />
      </svg>
    </span>
  );
}

/** Elegant placeholder shown until a real photo is uploaded from the Studio. */
export function PhotoPlaceholder({ seed = 0, label = '', tone = 'sand' }: { seed?: number; label?: string; tone?: 'sand' | 'navy' }) {
  const bg = tone === 'navy' ? '#0f2c47' : '#e8ddc8';
  const fg = tone === 'navy' ? '#c9a227' : '#0f2c47';
  const op = tone === 'navy' ? 0.3 : 0.14;
  const dy = (seed * 7) % 20;
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill={bg} />
      <g stroke={fg} strokeOpacity={op} fill="none" strokeWidth="1.2">
        <path d={`M-20 ${150 + dy}c30-22 60-22 90 0s60 22 90 0 60-22 90 0 60 22 90 0 60-22 90 0`} />
        <path d={`M-20 ${180 + dy}c30-22 60-22 90 0s60 22 90 0 60-22 90 0 60 22 90 0 60-22 90 0`} />
        <path d={`M-20 ${120 + dy}c30-22 60-22 90 0s60 22 90 0 60-22 90 0 60 22 90 0 60-22 90 0`} />
      </g>
      <rect x="16" y="16" width="368" height="268" fill="none" stroke={fg} strokeOpacity="0.22" />
      <g transform="translate(178 128) scale(1.85)" opacity="0.3" stroke={fg} fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16.7 8.5c1.6 1 2.8 2.3 3.3 3.5-.5 1.2-1.7 2.5-3.3 3.5-1.7 1.1-3.7 1.7-5.7 1.7-3.6 0-6.6-2-8-5.2 1.4-3.2 4.4-5.2 8-5.2 2 0 4 .6 5.7 1.7Z" />
        <path d="m20 12 2.5-2.2v4.4L20 12Z" />
      </g>
    </svg>
  );
}
