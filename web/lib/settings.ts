import { fallbackSettings } from './fallback';
import type { SiteSettings, LocaleText } from './types';

/** A localized field counts as filled only if some language actually has text. */
export function hasText(value: LocaleText): boolean {
  if (!value) return false;
  return Boolean(value.ka?.trim() || value.en?.trim() || value.ru?.trim());
}

/**
 * Is this value real content, or an empty shell?
 * Sanity returns `null`, `''`, `[]` and `{ ka: '' }` for fields the admin
 * hasn't filled in yet — all of those must fall back to the seed content.
 */
export function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim() !== '';
  if (typeof value === 'number' || typeof value === 'boolean') return true;
  if (Array.isArray(value)) return value.length > 0;

  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if ('ka' in obj || 'en' in obj || 'ru' in obj) return hasText(obj as LocaleText);
    if ('asset' in obj) {
      const asset = obj.asset as { _ref?: string } | undefined;
      return Boolean(asset?._ref);
    }
    return Object.keys(obj).length > 0;
  }
  return false;
}

/**
 * Merge Sanity content over the seed content FIELD BY FIELD.
 *
 * This is the important bit: the admin edits one document that holds the hero,
 * the about text, the contact details and the opening hours together. Replacing
 * the whole object would blank out every section the admin hasn't filled in yet.
 * Merging per field means filling in the hero title leaves everything else alone.
 */
export function mergeSettings(remote: SiteSettings | null | undefined): SiteSettings {
  if (!remote) return fallbackSettings;

  const merged: Record<string, unknown> = { ...fallbackSettings };
  for (const [key, value] of Object.entries(remote)) {
    if (isFilled(value)) merged[key] = value;
  }
  return merged as SiteSettings;
}
