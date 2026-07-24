import { describe, it, expect } from 'vitest';
import { t, portion, DAY_LABELS } from '@/lib/i18n';

describe('t() — language selection', () => {
  it('returns the requested language', () => {
    expect(t({ ka: 'ქართული', en: 'English' }, 'en')).toBe('English');
  });

  it('falls back to Georgian when the language is missing', () => {
    expect(t({ ka: 'ქართული' }, 'en')).toBe('ქართული');
  });

  it('falls back to any filled value when Georgian is missing', () => {
    expect(t({ en: 'English' }, 'ru')).toBe('English');
  });

  it('returns an empty string for null/undefined instead of crashing', () => {
    expect(t(null)).toBe('');
    expect(t(undefined)).toBe('');
  });

  it('skips empty strings rather than returning them', () => {
    expect(t({ ka: '', en: 'English' })).toBe('English');
  });

  it('defaults to Georgian when no locale is given', () => {
    expect(t({ ka: 'ქართული', en: 'English' })).toBe('ქართული');
  });
});

describe('portion() — units are translated, not stored as text', () => {
  it('formats grams in Georgian', () => {
    expect(portion(300, 'GRAM')).toBe('300 გ');
  });

  it('formats the same value in English', () => {
    expect(portion(300, 'GRAM', 'en')).toBe('300 g');
  });

  it('translates countable units — the case that broke plain text', () => {
    expect(portion(2, 'PIECE')).toBe('2 ცალი');
    expect(portion(2, 'PIECE', 'en')).toBe('2 pcs');
    expect(portion(2, 'PIECE', 'ru')).toBe('2 шт');
  });

  it('handles millilitres and portions', () => {
    expect(portion(350, 'MILLILITER')).toBe('350 მლ');
    expect(portion(1, 'PORTION')).toBe('1 პორცია');
  });

  it('returns an empty string when value or unit is missing', () => {
    expect(portion(undefined, 'GRAM')).toBe('');
    expect(portion(300, undefined)).toBe('');
    expect(portion(undefined, undefined)).toBe('');
  });

  it('does not treat 0 as missing', () => {
    expect(portion(0, 'GRAM')).toBe('0 გ');
  });

  it('ignores an unknown unit without crashing', () => {
    expect(portion(5, 'PARSEC')).toBe('5');
  });
});

describe('DAY_LABELS', () => {
  it('covers all seven days', () => {
    expect(Object.keys(DAY_LABELS)).toHaveLength(7);
  });

  it('maps day keys to Georgian names', () => {
    expect(DAY_LABELS.mon).toBe('ორშაბათი');
    expect(DAY_LABELS.sun).toBe('კვირა');
  });
});
