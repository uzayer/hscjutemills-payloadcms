import type { ArrayField, Field, GroupField, SelectField, TextField } from 'payload'

/** The three fixed Site Pages. Each one owns a group of fields and nothing else. */
export type PageType = 'home' | 'privacy' | 'terms'

/**
 * Shows a group only while the matching Site Page is being edited.
 *
 * Payload propagates `skipValidation` down from a field whose `admin.condition`
 * is false, so the `required` markers inside these groups apply to the page type
 * that owns them and are ignored on every other page.
 */
export const forPageType = (pageType: PageType): GroupField['admin'] => ({
  condition: (data) => data?.pageType === pageType,
})

/** A labelled link rendered as a button. */
export const action = (name: string, label: string): GroupField => ({
  name,
  type: 'group',
  label,
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: { description: 'A path such as /products, or a full https:// address.' },
    },
  ],
})

/** The icon names each section's renderer knows how to draw. */
export const iconField = (options: string[]): SelectField => ({
  name: 'icon',
  type: 'select',
  required: true,
  options: options.map((value) => ({ label: value, value })),
})

/** The small line of text above a section heading. */
export const eyebrowField = (): TextField => ({
  name: 'eyebrow',
  type: 'text',
  required: true,
  admin: { description: 'The small line above the heading.' },
})

export const headingField = (description?: string): TextField => ({
  name: 'heading',
  type: 'text',
  required: true,
  ...(description ? { admin: { description } } : {}),
})

/** An image chosen from the Media Assets library, with the alt text it is stored with. */
export const mediaField = (name: string, label: string): Field => ({
  name,
  type: 'upload',
  label,
  relationTo: 'media',
})

export const linkedList = (name: string, fields: Field[], singular: string): ArrayField => ({
  name,
  type: 'array',
  minRows: 1,
  labels: { singular, plural: `${singular}s` },
  fields,
})

/**
 * A label/value table. The mill's own design uses this shape four separate times —
 * the hero stamp, the mill fact sheet, each product's spec list, and the trade terms —
 * so the pairs are entered the same way everywhere and render as a definition list.
 */
export const labelValueList = (name: string, singular: string, label?: string): ArrayField => ({
  ...linkedList(
    name,
    [
      {
        type: 'row',
        fields: [
          { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
          { name: 'value', type: 'text', required: true, admin: { width: '60%' } },
        ],
      },
    ],
    singular,
  ),
  ...(label ? { label } : {}),
  admin: { components: { RowLabel: '@/components/admin/RowLabels#SpecificationRowLabel' } },
})

/** A list of short strings — market names, tags, a checklist. */
export const phraseList = (name: string, singular: string, description?: string): ArrayField => ({
  ...linkedList(name, [{ name: 'text', type: 'text', required: true }], singular),
  admin: {
    components: { RowLabel: '@/components/admin/RowLabels#TextRowLabel' },
    ...(description ? { description } : {}),
  },
})
