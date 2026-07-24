import { defineType, defineField } from 'sanity';

export const galleryCategory = defineType({
  name: 'galleryCategory',
  title: 'გალერეის კატეგორია',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'დასახელება', type: 'localeString', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'მისამართი (slug)',
      type: 'slug',
      options: { source: 'name.ka', maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'sortOrder', title: 'თანმიმდევრობა', type: 'number', initialValue: 0 }),
    defineField({ name: 'isVisible', title: 'ჩანს საიტზე', type: 'boolean', initialValue: true }),
  ],
  preview: { select: { title: 'name.ka', subtitle: 'slug.current' } },
});

export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'გალერეის ფოტო',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'ფოტო',
      type: 'image',
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'title', title: 'სათაური', type: 'localeString' }),
    defineField({
      name: 'alt',
      title: 'Alt ტექსტი',
      type: 'localeString',
      description: 'აღწერა უსინათლოებისთვის და საძიებო სისტემებისთვის',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'კატეგორია',
      type: 'reference',
      to: [{ type: 'galleryCategory' }],
    }),
    defineField({ name: 'sortOrder', title: 'თანმიმდევრობა', type: 'number', initialValue: 0 }),
    defineField({ name: 'isVisible', title: 'ჩანს საიტზე', type: 'boolean', initialValue: true }),
  ],
  preview: { select: { title: 'title.ka', subtitle: 'alt.ka', media: 'image' } },
});
