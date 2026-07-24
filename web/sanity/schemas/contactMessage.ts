import { defineType, defineField } from 'sanity';

export const contactMessage = defineType({
  name: 'contactMessage',
  title: 'შეტყობინება',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'სახელი', type: 'string', readOnly: true }),
    defineField({ name: 'email', title: 'ელფოსტა', type: 'string', readOnly: true }),
    defineField({ name: 'phone', title: 'ტელეფონი', type: 'string', readOnly: true }),
    defineField({ name: 'message', title: 'შეტყობინება', type: 'text', readOnly: true }),
    defineField({ name: 'consentedAt', title: 'თანხმობის დრო', type: 'datetime', readOnly: true }),
    defineField({
      name: 'status',
      title: 'სტატუსი',
      type: 'string',
      initialValue: 'NEW',
      options: {
        list: [
          { title: 'ახალი', value: 'NEW' },
          { title: 'ნანახი', value: 'SEEN' },
          { title: 'დამუშავებული', value: 'PROCESSED' },
          { title: 'დაარქივებული', value: 'ARCHIVED' },
          { title: 'სპამი', value: 'SPAM' },
        ],
        layout: 'radio',
      },
    }),
  ],
  orderings: [{ title: 'ახლიდან', name: 'newest', by: [{ field: '_createdAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'name', subtitle: 'message', status: 'status' },
    prepare: ({ title, subtitle, status }) => ({
      title: `${title ?? 'უცნობი'}${status === 'NEW' ? '  •' : ''}`,
      subtitle: (subtitle ?? '').slice(0, 70),
    }),
  },
});
