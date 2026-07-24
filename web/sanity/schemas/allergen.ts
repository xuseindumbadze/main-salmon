import { defineType, defineField } from 'sanity';

export const allergen = defineType({
  name: 'allergen',
  title: 'ალერგენი',
  type: 'document',
  fields: [
    defineField({
      name: 'code',
      title: 'კოდი',
      type: 'string',
      description: 'ენისგან დამოუკიდებელი კოდი, მაგ. FISH, GLUTEN',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'name', title: 'დასახელება', type: 'localeString', validation: (r) => r.required() }),
  ],
  preview: { select: { title: 'name.ka', subtitle: 'code' } },
});
