import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { WaveRule } from '@/components/Ornaments';
import { SmartImage } from '@/components/SmartImage';
import { PhotoFrame } from '@/components/PhotoFrame';
import { AllergenList } from '@/components/AllergenList';
import { sanityFetch } from '@/sanity/client';
import { MENU_ITEM_BY_SLUG_QUERY, MENU_ITEM_SLUGS_QUERY } from '@/sanity/queries';
import { fallbackItems, fallbackCategories } from '@/lib/fallback';
import { t, portion } from '@/lib/i18n';
import { siteUrl } from '@/sanity/env';
import type { MenuItem } from '@/lib/types';

export const revalidate = 60;

/** Look in Sanity first; fall back to the seed dish with the same slug. */
async function getDish(slug: string): Promise<MenuItem | null> {
  const fromSanity = await sanityFetch<MenuItem>(MENU_ITEM_BY_SLUG_QUERY, { slug });
  if (fromSanity) return fromSanity;
  return fallbackItems.find((i) => i.slug === slug) ?? null;
}

export async function generateStaticParams() {
  const slugs = await sanityFetch<{ slug: string }[]>(MENU_ITEM_SLUGS_QUERY);
  if (slugs?.length) return slugs.filter((s) => s.slug).map((s) => ({ slug: s.slug }));
  return fallbackItems.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dish = await getDish(slug);
  if (!dish) return { title: 'კერძი ვერ მოიძებნა' };

  const name = t(dish.name);
  const description = t(dish.shortDescription) || t(dish.fullDescription) || `${name} — Salmon, ბათუმი.`;

  return {
    title: name,
    description,
    alternates: { canonical: `/menu/${dish.slug}` },
    openGraph: { title: `${name} — Salmon`, description, type: 'article' },
  };
}

export default async function DishPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dish = await getDish(slug);
  if (!dish) notFound();

  const name = t(dish.name);
  const categoryName =
    t(dish.categoryName) || t(fallbackCategories.find((c) => c.slug === dish.categorySlug)?.name);
  const size = portion(dish.portionValue, dish.portionUnit);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    name,
    description: t(dish.shortDescription) || t(dish.fullDescription) || undefined,
    offers: dish.price != null ? { '@type': 'Offer', price: dish.price, priceCurrency: 'GEL' } : undefined,
    suitableForDiet: undefined,
    url: `${siteUrl}/menu/${dish.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="section dish-section">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label="ნავიგაციის გზა">
            <Link href="/">მთავარი</Link>
            <span aria-hidden="true">/</span>
            <Link href="/menu">მენიუ</Link>
            {categoryName && (
              <>
                <span aria-hidden="true">/</span>
                <span>{categoryName}</span>
              </>
            )}
          </nav>

          <div className="grid grid-2 dish-layout">
            <PhotoFrame ornate>
              <SmartImage
                image={dish.image}
                alt={t(dish.image?.alt) || name}
                seed={3}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </PhotoFrame>

            <div>
              {categoryName && <p className="eyebrow">{categoryName}</p>}
              <h1>{name}</h1>
              <WaveRule />

              <div className="dish-meta">
                <span className="price price-lg">{dish.price != null ? `${dish.price} ₾` : '—'}</span>
                {size && <span className="portion">{size}</span>}
                {dish.isAvailable === false && <span className="badge">დროებით არ არის</span>}
              </div>

              {(dish.isPopular || dish.isNew || dish.isFeatured) && (
                <div className="card-badges static-badges">
                  {dish.isFeatured && <span className="badge badge-gold">გამორჩეული</span>}
                  {dish.isPopular && <span className="badge">პოპულარული</span>}
                  {dish.isNew && <span className="badge">ახალი</span>}
                </div>
              )}

              {t(dish.fullDescription) ? (
                <p className="dish-desc">{t(dish.fullDescription)}</p>
              ) : (
                <p className="dish-desc">{t(dish.shortDescription)}</p>
              )}

              {dish.ingredients && dish.ingredients.length > 0 && (
                <div className="ingredient-block">
                  <h3 className="allergen-title">ინგრედიენტები</h3>
                  <p className="ingredient-text">{dish.ingredients.map((i) => t(i)).filter(Boolean).join(' · ')}</p>
                </div>
              )}

              <AllergenList allergens={dish.allergens} />

              <div className="dish-actions">
                <Link className="btn btn-outline" href="/menu">← მენიუში დაბრუნება</Link>
                <Link className="btn btn-primary" href="/contact">დაგვიკავშირდით</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
