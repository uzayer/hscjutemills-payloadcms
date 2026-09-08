import type { GroupField } from 'payload'

/** Privacy and Terms. Both are one dated body of prose. */
export const legal: GroupField = {
  name: 'legal',
  type: 'group',
  label: 'Legal content',
  admin: {
    condition: (data) => data?.pageType === 'privacy' || data?.pageType === 'terms',
  },
  fields: [
    {
      name: 'updated',
      type: 'date',
      required: true,
      admin: { date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' } },
    },
    { name: 'content', type: 'richText', required: true },
  ],
}
