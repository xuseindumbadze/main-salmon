import { defineType, defineField } from 'sanity';

/** Single document holding every editable text on the site. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'საიტის პარამეტრები',
  type: 'document',
  groups: [
    { name: 'home', title: 'მთავარი გვერდი', default: true },
    { name: 'about', title: 'ჩვენ შესახებ' },
    { name: 'contact', title: 'კონტაქტი' },
    { name: 'hours', title: 'სამუშაო საათები' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // --- Home ---
    defineField({ name: 'heroTitle', title: 'Hero სათაური', type: 'localeString', group: 'home' }),
    defineField({ name: 'heroText', title: 'Hero ტექსტი', type: 'localeText', group: 'home' }),
    defineField({
      name: 'heroImage',
      title: 'Hero ფოტო',
      type: 'image',
      group: 'home',
      options: { hotspot: true },
    }),
    defineField({ name: 'introTitle', title: 'წარდგენის სათაური', type: 'localeString', group: 'home' }),
    defineField({ name: 'introText', title: 'წარდგენის ტექსტი', type: 'localeText', group: 'home' }),
    defineField({
      name: 'introImage',
      title: 'წარდგენის ფოტო',
      type: 'image',
      group: 'home',
      options: { hotspot: true },
    }),

    // --- About ---
    defineField({ name: 'aboutTitle', title: 'სათაური', type: 'localeString', group: 'about' }),
    defineField({ name: 'aboutHistory', title: 'ისტორია', type: 'localeText', group: 'about' }),
    defineField({ name: 'aboutConcept', title: 'კონცეფცია', type: 'localeText', group: 'about' }),
    defineField({ name: 'aboutTeam', title: 'გუნდი / შეფ-მზარეული', type: 'localeText', group: 'about' }),
    defineField({
      name: 'aboutImage',
      title: 'ფოტო',
      type: 'image',
      group: 'about',
      options: { hotspot: true },
    }),
    defineField({
      name: 'values',
      title: 'ღირებულებები',
      type: 'array',
      group: 'about',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'სათაური', type: 'localeString' },
            { name: 'text', title: 'ტექსტი', type: 'localeText' },
          ],
          preview: { select: { title: 'title.ka' } },
        },
      ],
    }),

    // --- Contact ---
    defineField({ name: 'address', title: 'მისამართი', type: 'localeString', group: 'contact' }),
    defineField({ name: 'phone', title: 'ტელეფონი', type: 'string', group: 'contact' }),
    defineField({ name: 'email', title: 'ელფოსტა', type: 'string', group: 'contact' }),
    defineField({ name: 'mapQuery', title: 'რუკის მისამართი', type: 'string', group: 'contact' }),
    defineField({ name: 'facebook', title: 'Facebook', type: 'url', group: 'contact' }),
    defineField({ name: 'instagram', title: 'Instagram', type: 'url', group: 'contact' }),

    // --- Hours ---
    defineField({
      name: 'openingHours',
      title: 'სამუშაო საათები',
      type: 'array',
      group: 'hours',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'day',
              title: 'დღე',
              type: 'string',
              options: {
                list: [
                  { title: 'ორშაბათი', value: 'mon' },
                  { title: 'სამშაბათი', value: 'tue' },
                  { title: 'ოთხშაბათი', value: 'wed' },
                  { title: 'ხუთშაბათი', value: 'thu' },
                  { title: 'პარასკევი', value: 'fri' },
                  { title: 'შაბათი', value: 'sat' },
                  { title: 'კვირა', value: 'sun' },
                ],
              },
            },
            { name: 'open', title: 'იხსნება', type: 'string' },
            { name: 'close', title: 'იკეტება', type: 'string' },
            { name: 'closed', title: 'დაკეტილია', type: 'boolean', initialValue: false },
          ],
          preview: {
            select: { day: 'day', open: 'open', close: 'close', closed: 'closed' },
            prepare: ({ day, open, close, closed }) => ({
              title: day ?? '',
              subtitle: closed ? 'დაკეტილია' : `${open ?? ''} – ${close ?? ''}`,
            }),
          },
        },
      ],
    }),

    // --- SEO ---
    defineField({ name: 'seoTitle', title: 'SEO სათაური', type: 'localeString', group: 'seo' }),
    defineField({ name: 'seoDescription', title: 'SEO აღწერა', type: 'localeText', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'საიტის პარამეტრები' }) },
});
