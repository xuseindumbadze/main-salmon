import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/GalleryGrid';
import { InfoIcon } from '@/components/Icons';
import { sanityFetch } from '@/sanity/client';
import { GALLERY_CATEGORIES_QUERY, GALLERY_IMAGES_QUERY } from '@/sanity/queries';
import { fallbackGalleryCategories } from '@/lib/fallback';
import type { GalleryCategory, GalleryImageDoc } from '@/lib/types';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'გალერეა',
  description: 'Salmon-ის ფოტოგალერეა: კერძები, ინტერიერი და ატმოსფერო.',
};

export default async function GalleryPage() {
  const categories = (await sanityFetch<GalleryCategory[]>(GALLERY_CATEGORIES_QUERY)) ?? fallbackGalleryCategories;
  const images = await sanityFetch<GalleryImageDoc[]>(GALLERY_IMAGES_QUERY);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Salmon</p>
          <h1>გალერეა</h1>
          <p>კერძები, ინტერიერი და რესტორნის ატმოსფერო.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {images === null && (
            <div className="note">
              <InfoIcon /> ფოტოები დროებითია — რეალურ ფოტოებს ატვირთავთ ადმინისტრირების პანელიდან (/studio).
            </div>
          )}
          <GalleryGrid categories={categories} images={images ?? []} />
        </div>
      </section>
    </>
  );
}
