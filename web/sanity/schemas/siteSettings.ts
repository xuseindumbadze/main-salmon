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

    // --- Home: hero info line ---
    defineField({
      name: 'ratingValue',
      title: 'რეიტინგი',
      type: 'string',
      group: 'home',
      description: 'მაგ. 4.8 — ჩანს hero-ზე და „რატომ Salmon" სექციაში',
    }),
    defineField({
      name: 'reviewCount',
      title: 'შეფასებების რაოდენობა',
      type: 'string',
      group: 'home',
      description: 'მაგ. 216',
    }),
    defineField({
      name: 'heroHours',
      title: 'hero — საათების ხაზი',
      type: 'localeString',
      group: 'home',
      description: 'მაგ. 09:30 – 23:00 · ყოველდღე',
    }),
    defineField({
      name: 'heroServices',
      title: 'hero — მომსახურების ხაზი',
      type: 'localeString',
      group: 'home',
      description: 'მაგ. დარბაზი · წაღება · მიტანა',
    }),

    // --- Home: section headings ---
    defineField({ name: 'featuredTitle', title: 'სექცია: პოპულარული კერძები', type: 'localeString', group: 'home' }),
    defineField({ name: 'categoriesTitle', title: 'სექცია: კატეგორიები', type: 'localeString', group: 'home' }),
    defineField({ name: 'galleryTitle', title: 'სექცია: გალერეა', type: 'localeString', group: 'home' }),
    defineField({ name: 'visitTitle', title: 'სექცია: მისამართი და საათები', type: 'localeString', group: 'home' }),

    // --- Home: "why us" blocks ---
    defineField({ name: 'featuresTitle', title: 'სექცია: რას გთავაზობთ', type: 'localeString', group: 'home' }),
    defineField({
      name: 'features',
      title: 'უპირატესობები',
      type: 'array',
      group: 'home',
      description: 'მთავარ გვერდზე „რატომ Salmon" ბლოკები. სასურველია 4 ცალი.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'icon',
              title: 'ხატულა',
              type: 'string',
              options: {
                list: [
                  { title: 'თევზი', value: 'fish' },
                  { title: 'ტალღა', value: 'wave' },
                  { title: 'შეფ-მზარეული', value: 'chef' },
                  { title: 'ვარსკვლავი', value: 'star' },
                  { title: 'ფოთოლი', value: 'leaf' },
                  { title: 'თასი', value: 'bowl' },
                  { title: 'ჭიქა', value: 'cup' },
                  { title: 'დესერტი', value: 'cake' },
                  { title: 'საათი', value: 'clock' },
                  { title: 'მდებარეობა', value: 'pin' },
                ],
              },
              initialValue: 'fish',
            },
            { name: 'title', title: 'სათაური', type: 'localeString' },
            { name: 'text', title: 'ტექსტი', type: 'localeText' },
          ],
          preview: { select: { title: 'title.ka', subtitle: 'text.ka' } },
        },
      ],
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
