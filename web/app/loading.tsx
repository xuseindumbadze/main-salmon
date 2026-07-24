/** Route-level loading state — shown while a page's data is being fetched. */
export default function Loading() {
  return (
    <section className="section" aria-busy="true" aria-live="polite">
      <div className="wrap">
        <span className="sr-only">იტვირთება…</span>
        <div className="skeleton-line" style={{ width: '38%', height: 30, margin: '0 0 20px' }} />
        <div className="skeleton-line" style={{ width: '62%', height: 14, margin: '0 0 40px' }} />
        <div className="skeleton-grid grid-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div className="skeleton" key={i}>
              <div className="skeleton-media" />
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
