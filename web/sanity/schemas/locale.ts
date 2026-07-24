import { defineType } from 'sanity';

/**
 * i18n-ready text.
 * Georgian is required now; English and Russian can be filled in later
 * without changing the schema or the code.
 */
export const localeString = defineType({
  name: 'localeString',
  title: 'ტექსტი',
  type: 'object',
  fields: [
    { name: 'ka', title: 'ქართული', type: 'string', validation: (r) => r.required() },
    { name: 'en', title: 'English', type: 'string' },
    { name: 'ru', title: 'Русский', type: 'string' },
  ],
  options: { collapsible: true, collapsed: false },
});

export const localeText = defineType({
  name: 'localeText',
  title: 'ტექსტი (გრძელი)',
  type: 'object',
  fields: [
    { name: 'ka', title: 'ქართული', type: 'text', rows: 4, validation: (r) => r.required() },
    { name: 'en', title: 'English', type: 'text', rows: 4 },
    { name: 'ru', title: 'Русский', type: 'text', rows: 4 },
  ],
  options: { collapsible: true, collapsed: false },
});
