import type { MetadataRoute } from 'next';
import { siteUrl } from '@/sanity/env';
import { sanityFetch } from '@/sanity/client';
import { MENU_ITEM_SLUGS_QUERY } from '@/sanity/queries';
import { fallbackItems } from '@/lib/fallback';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/menu', '/gallery', '/about', '/contact'].map((r) => ({
    url: `${siteUrl}${r}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: r === '' ? 1 : 0.8,
  }));

  const slugs = await sanityFetch<{ slug: string }[]>(MENU_ITEM_SLUGS_QUERY);
  const dishSlugs = slugs?.length ? slugs.map((s) => s.slug) : fallbackItems.map((i) => i.slug);

  const dishes = dishSlugs.filter(Boolean).map((slug) => ({
    url: `${siteUrl}/menu/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...pages, ...dishes];
}
