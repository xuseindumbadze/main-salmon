import { describe, it, expect } from 'vitest';
import {
  fallbackItems,
  fallbackCategories,
  fallbackAllergens,
  fallbackGalleryCategories,
  fallbackSettings,
  RESTAURANT,
} from '@/lib/fallback';
import { t } from '@/lib/i18n';

describe('seed content integrity', () => {
  it('gives every dish a unique slug — slugs become URLs', () => {
    const slugs = fallbackItems.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('gives every dish a Georgian name and a price', () => {
    for (const item of fallbackItems) {
      expect(t(item.name), `missing name: ${item.slug}`).not.toBe('');
      expect(typeof item.price).toBe('number');
    }
  });

  it('only points dishes at categories that exist', () => {
    const known = new Set(fallbackCategories.map((c) => c.slug));
    for (const item of fallbackItems) {
      if (item.categorySlug) expect(known.has(item.categorySlug)).toBe(true);
    }
  });

  it('uses unique category slugs', () => {
    const slugs = fallbackCategories.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const gallery = fallbackGalleryCategories.map((c) => c.slug);
    expect(new Set(gallery).size).toBe(gallery.length);
  });

  it('uses unique allergen codes', () => {
    const codes = fallbackAllergens.map((a) => a.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('only attaches allergens that exist in the allergen list', () => {
    const known = new Set(fallbackAllergens.map((a) => a.code));
    for (const item of fallbackItems) {
      for (const a of item.allergens ?? []) {
        expect(known.has(a.code), `${item.slug} → ${a.code}`).toBe(true);
      }
    }
  });

  it('marks fish and shellfish dishes with an allergen', () => {
    const tartare = fallbackItems.find((i) => i.slug === 'salmonis-tartari');
    expect(tartare?.allergens?.some((a) => a.code === 'FISH')).toBe(true);
  });

  it('pairs a portion unit with every portion value', () => {
    for (const item of fallbackItems) {
      if (item.portionValue != null) expect(item.portionUnit).toBeTruthy();
    }
  });

  it('covers all seven days of opening hours', () => {
    expect(fallbackSettings.openingHours).toHaveLength(7);
  });

  it('keeps the real Google Business contact details', () => {
    expect(RESTAURANT.phone).toBe('+995575777725');
    expect(RESTAURANT.address).toContain('ბათუმი');
    expect(RESTAURANT.rating).toBe('4.8');
  });
});
