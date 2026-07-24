import type { LocaleText, Locale } from './types';

export const DEFAULT_LOCALE: Locale = 'ka';

/** Picks the active language, falling back to Georgian, then to any filled value. */
export function t(value: LocaleText, locale: Locale = DEFAULT_LOCALE): string {
  if (!value) return '';
  return value[locale] || value.ka || value.en || value.ru || '';
}

const UNIT_LABELS: Record<string, Record<Locale, string>> = {
  GRAM: { ka: 'გ', en: 'g', ru: 'г' },
  KILOGRAM: { ka: 'კგ', en: 'kg', ru: 'кг' },
  MILLILITER: { ka: 'მლ', en: 'ml', ru: 'мл' },
  LITER: { ka: 'ლ', en: 'l', ru: 'л' },
  PIECE: { ka: 'ცალი', en: 'pcs', ru: 'шт' },
  PORTION: { ka: 'პორცია', en: 'portion', ru: 'порция' },
};

/** "300 გ" in Georgian, "300 g" in English — the unit is translated, not stored as text. */
export function portion(value?: number, unit?: string, locale: Locale = DEFAULT_LOCALE): string {
  if (value == null || !unit) return '';
  const label = UNIT_LABELS[unit]?.[locale] ?? '';
  return `${value} ${label}`.trim();
}

export const DAY_LABELS: Record<string, string> = {
  mon: 'ორშაბათი',
  tue: 'სამშაბათი',
  wed: 'ოთხშაბათი',
  thu: 'ხუთშაბათი',
  fri: 'პარასკევი',
  sat: 'შაბათი',
  sun: 'კვირა',
};
