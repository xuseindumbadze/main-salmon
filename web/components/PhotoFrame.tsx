/**
 * Classic picture frame: white mat, thin gold rule, soft shadow.
 * `ornate` adds gold corner brackets — used on the larger images
 * (home intro, about, dish detail, lightbox), while gallery tiles
 * stay lighter so a grid of them doesn't get busy.
 */
export function PhotoFrame({
  children,
  ratio = '4 / 3',
  ornate = false,
  className = '',
}: {
  children: React.ReactNode;
  ratio?: string;
  ornate?: boolean;
  className?: string;
}) {
  const classes = ['frame', ornate ? 'frame-lg frame-corners' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {ornate && (
        <>
          <span className="frame-corner tl" aria-hidden="true" />
          <span className="frame-corner tr" aria-hidden="true" />
          <span className="frame-corner bl" aria-hidden="true" />
          <span className="frame-corner br" aria-hidden="true" />
        </>
      )}
      <span className="frame-media" style={{ aspectRatio: ratio }}>
        {children}
      </span>
    </div>
  );
}
