import { defineType, defineField } from 'sanity';

export const menuCategory = defineType({
  name: 'menuCategory',
  title: 'მენიუს კატეგორია',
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
    defineField({ name: 'description', title: 'აღწერა', type: 'localeText' }),
    defineField({ name: 'sortOrder', title: 'თანმიმდევრობა', type: 'number', initialValue: 0 }),
    defineField({ name: 'isVisible', title: 'ჩანს საიტზე', type: 'boolean', initialValue: true }),
  ],
  orderings: [{ title: 'თანმიმდევრობით', name: 'sortOrder', by: [{ field: 'sortOrder', direction: 'asc' }] }],
  preview: {
    select: { title: 'name.ka', subtitle: 'slug.current', visible: 'isVisible' },
    prepare: ({ title, subtitle, visible }) => ({
      title: title ?? 'უსახელო',
      subtitle: `${subtitle ?? ''}${visible === false ? '  ·  დამალული' : ''}`,
    }),
  },
});
