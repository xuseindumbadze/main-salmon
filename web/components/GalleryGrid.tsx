'use client';

import { useEffect, useState } from 'react';
import { SmartImage } from './SmartImage';
import { PhotoFrame } from './PhotoFrame';
import { CloseIcon } from './Icons';
import { t } from '@/lib/i18n';
import type { GalleryCategory, GalleryImageDoc } from '@/lib/types';

export function GalleryGrid({
  categories,
  images,
  placeholderCount = 12,
}: {
  categories: GalleryCategory[];
  images: GalleryImageDoc[];
  placeholderCount?: number;
}) {
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState<number | null>(null);

  const items: GalleryImageDoc[] =
    images.length > 0
      ? images
      : Array.from({ length: placeholderCount }, (_, i) => ({
          _id: `ph-${i}`,
          alt: { ka: `ფოტო ${i + 1} — აღწერა დაემატება ადმინისტრირების პანელიდან` },
          // Spread the placeholders across the categories so the filter still
          // demonstrates something instead of landing on an empty grid.
          categorySlug: categories.length ? categories[i % categories.length].slug : undefined,
        }));

  const visible = cat === 'all' ? items : items.filter((i) => i.categorySlug === cat);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open !== null ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div className="chips" role="group" aria-label="გალერეის კატეგორიები" style={{ marginBottom: 24 }}>
        <button className="chip" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
          ყველა
        </button>
        {categories.map((c) => (
          <button key={c._id} className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>
            {t(c.name)}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="gallery-grid">
          {visible.map((img, i) => (
            <button
              key={img._id}
              className="gallery-item frame"
              onClick={() => setOpen(i)}
              aria-label="ფოტოს გადიდება"
            >
              <span className="frame-media" style={{ aspectRatio: '1 / 1' }}>
                <SmartImage image={img.image} alt={t(img.alt)} seed={30 + i} sizes="(max-width: 768px) 50vw, 25vw" />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="state">
          <h3>ამ კატეგორიაში ფოტო არ არის</h3>
          <p>აირჩიეთ სხვა კატეგორია.</p>
        </div>
      )}

      {open !== null && visible[open] && (
        <div className="lightbox" data-open="true" role="dialog" aria-modal="true" aria-label="ფოტო" onClick={() => setOpen(null)}>
          <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="დახურვა">
            <CloseIcon />
          </button>
          <figure className="lightbox-inner" style={{ margin: 0 }} onClick={(e) => e.stopPropagation()}>
            <PhotoFrame ornate>
              <SmartImage image={visible[open].image} alt={t(visible[open].alt)} seed={30 + open} sizes="80vw" />
            </PhotoFrame>
            <figcaption>{t(visible[open].title) || t(visible[open].alt)}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
