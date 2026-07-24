'use client';

/**
 * Last-resort handler: catches errors thrown in the root layout itself,
 * where the normal error page can't render. Must include <html>/<body>.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ka">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#faf6ee',
          color: '#17232e',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
          padding: 24,
        }}
      >
        <div>
          <p style={{ fontSize: 64, color: '#b8873f', margin: '0 0 8px' }}>500</p>
          <h1 style={{ fontSize: 24, margin: '0 0 12px' }}>რაღაც შეფერხდა</h1>
          <p style={{ color: '#5d6b78', margin: '0 0 24px' }}>
            გვერდის ჩატვირთვა ვერ მოხერხდა. სცადეთ ხელახლა.
          </p>
          <button
            onClick={reset}
            style={{
              background: '#b8873f',
              color: '#172736',
              border: 0,
              borderRadius: 3,
              padding: '13px 26px',
              fontSize: 15,
              cursor: 'pointer',
            }}
          >
            ხელახლა ცდა
          </button>
        </div>
      </body>
    </html>
  );
}
