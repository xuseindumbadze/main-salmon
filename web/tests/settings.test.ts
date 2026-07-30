import { describe, it, expect } from 'vitest';
import { mergeSettings, isFilled, hasText } from '@/lib/settings';
import { fallbackSettings } from '@/lib/fallback';
import { t } from '@/lib/i18n';
import type { SiteSettings } from '@/lib/types';

/**
 * The admin edits one document holding the hero, the about text, the contact
 * details and the hours. Filling in one field must never blank out the others.
 */
describe('mergeSettings — partial content must not wipe the rest', () => {
  it('falls back entirely when nothing has been entered', () => {
    expect(mergeSettings(null)).toEqual(fallbackSettings);
    expect(mergeSettings(undefined)).toEqual(fallbackSettings);
  });

  it('keeps every other section when only the hero title is filled', () => {
    const merged = mergeSettings({ heroTitle: { ka: 'ახალი სათაური' } } as SiteSettings);
    expect(t(merged.heroTitle)).toBe('ახალი სათაური');
    expect(t(merged.aboutHistory)).toBe(t(fallbackSettings.aboutHistory));
    expect(merged.openingHours).toHaveLength(7);
    expect(merged.phone).toBe(fallbackSettings.phone);
  });

  it('treats an empty localized field as not filled', () => {
    const merged = mergeSettings({ heroTitle: { ka: '   ' } } as SiteSettings);
    expect(t(merged.heroTitle)).toBe(t(fallbackSettings.heroTitle));
  });

  it('treats null, empty string and empty array as not filled', () => {
    const merged = mergeSettings({
      phone: '',
      email: null,
      openingHours: [],
    } as unknown as SiteSettings);
    expect(merged.phone).toBe(fallbackSettings.phone);
    expect(merged.email).toBe(fallbackSettings.email);
    expect(merged.openingHours).toHaveLength(7);
  });

  it('accepts an image only once it has an asset reference', () => {
    const empty = mergeSettings({ heroImage: {} } as SiteSettings);
    expect(empty.heroImage).toBe(fallbackSettings.heroImage);

    const real = mergeSettings({ heroImage: { asset: { _ref: 'image-abc' } } } as SiteSettings);
    expect(real.heroImage?.asset?._ref).toBe('image-abc');
  });

  it('replaces opening hours once the admin sets them', () => {
    const merged = mergeSettings({
      openingHours: [{ day: 'mon', open: '10:00', close: '22:00' }],
    } as SiteSettings);
    expect(merged.openingHours).toHaveLength(1);
    expect(merged.openingHours?.[0].close).toBe('22:00');
  });

  it('does not mutate the seed content', () => {
    const before = JSON.stringify(fallbackSettings);
    mergeSettings({ heroTitle: { ka: 'X' }, phone: '+995000' } as SiteSettings);
    expect(JSON.stringify(fallbackSettings)).toBe(before);
  });
});

describe('newly editable home-page fields', () => {
  it('ships defaults for the section headings and feature blocks', () => {
    const s = mergeSettings(null);
    expect(t(s.featuredTitle)).not.toBe('');
    expect(t(s.featuresTitle)).not.toBe('');
    expect(s.features).toHaveLength(4);
    expect(s.ratingValue).toBeTruthy();
  });

  it('lets the admin replace the feature blocks wholesale', () => {
    const merged = mergeSettings({
      features: [{ icon: 'star', title: { ka: 'ახალი' }, text: { ka: 'ტექსტი' } }],
    } as SiteSettings);
    expect(merged.features).toHaveLength(1);
    expect(t(merged.features?.[0].title)).toBe('ახალი');
  });

  it('keeps the default features when the admin empties the list', () => {
    const merged = mergeSettings({ features: [] } as SiteSettings);
    expect(merged.features).toHaveLength(4);
  });

  it('lets the rating be overridden without touching anything else', () => {
    const merged = mergeSettings({ ratingValue: '4.9' } as SiteSettings);
    expect(merged.ratingValue).toBe('4.9');
    expect(merged.reviewCount).toBe(fallbackSettings.reviewCount);
    expect(t(merged.heroTitle)).toBe(t(fallbackSettings.heroTitle));
  });
});

describe('isFilled / hasText', () => {
  it('rejects empty values', () => {
    for (const v of [null, undefined, '', '   ', [], { ka: '' }, { asset: undefined }]) {
      expect(isFilled(v), String(JSON.stringify(v))).toBe(false);
    }
  });

  it('accepts real values', () => {
    for (const v of ['text', 0, false, ['a'], { ka: 'ტექსტი' }, { asset: { _ref: 'x' } }]) {
      expect(isFilled(v), String(JSON.stringify(v))).toBe(true);
    }
  });

  it('counts any language as text', () => {
    expect(hasText({ en: 'only english' })).toBe(true);
    expect(hasText({ ka: '', en: '', ru: '' })).toBe(false);
  });
});
