import type { GroupField } from 'payload'

import {
  action,
  eyebrowField,
  forPageType,
  headingField,
  labelValueList,
  linkedList,
  phraseList,
} from './shared'

/**
 * The Home Site Page, section by section in the order a buyer reads them. The mill is
 * a single-page site: everything a buyer needs to place an inquiry is here, and the
 * only other public routes are the product catalogue and the legal pages.
 */
export const home: GroupField = {
  name: 'home',
  type: 'group',
  label: 'Home page',
  admin: forPageType('home'),
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        eyebrowField(),
        headingField('The first line, in cream.'),
        {
          name: 'headingEmphasis',
          type: 'text',
          required: true,
          admin: { description: 'The second line, set in gold on its own row.' },
        },
        { name: 'subtext', type: 'textarea', required: true },
        action('primaryAction', 'Primary button'),
        action('secondaryAction', 'Secondary button'),
        labelValueList('stamp', 'Stamp line', 'Mill stamp'),
        {
          ...linkedList(
            'strip',
            [
              { name: 'title', type: 'text', required: true },
              { name: 'description', type: 'text', required: true },
            ],
            'Strip item',
          ),
          label: 'Claim strip',
          maxRows: 4,
          admin: {
            components: { RowLabel: '@/components/admin/RowLabels#TitledRowLabel' },
            description: 'The four claims across the foot of the hero.',
          },
        },
      ],
    },
    {
      name: 'mill',
      type: 'group',
      label: 'The mill',
      fields: [
        eyebrowField(),
        headingField(),
        {
          ...linkedList(
            'paragraphs',
            [{ name: 'text', type: 'textarea', required: true }],
            'Paragraph',
          ),
          admin: {
            components: { RowLabel: '@/components/admin/RowLabels#TextRowLabel' },
            description: 'Rendered in order beside the fact sheet.',
          },
        },
        {
          name: 'factsHeading',
          type: 'text',
          admin: {
            description:
              'Optional heading above the fact sheet. The facts themselves are held once under Site content → Company details.',
          },
        },
      ],
    },
    {
      name: 'products',
      type: 'group',
      label: 'Product range',
      fields: [
        eyebrowField(),
        headingField(),
        { name: 'lede', type: 'textarea', required: true },
        {
          name: 'chartHeading',
          type: 'text',
          required: true,
          admin: { description: 'Heading above the sack specification chart.' },
        },
        {
          name: 'note',
          type: 'textarea',
          required: true,
          admin: { description: 'The caveat printed under the chart, in the ruled note block.' },
        },
        {
          name: 'noteLead',
          type: 'text',
          required: true,
          admin: { description: 'The bolded opening of that note, such as "About these numbers."' },
        },
      ],
    },
    {
      name: 'yarn',
      type: 'group',
      label: 'Yarn grades',
      fields: [
        eyebrowField(),
        headingField(),
        { name: 'lede', type: 'textarea', required: true },
        {
          name: 'note',
          type: 'textarea',
          required: true,
          admin: { description: 'The closing note under the grade table.' },
        },
      ],
    },
    {
      name: 'process',
      type: 'group',
      label: 'How an order runs',
      fields: [
        eyebrowField(),
        headingField(),
        { name: 'lede', type: 'textarea', required: true },
        {
          ...linkedList(
            'steps',
            [
              {
                name: 'stage',
                type: 'text',
                required: true,
                admin: { description: 'The label above the step, such as "Stage 01".' },
              },
              { name: 'title', type: 'text', required: true },
              { name: 'description', type: 'textarea', required: true },
            ],
            'Stage',
          ),
          admin: {
            components: { RowLabel: '@/components/admin/RowLabels#TitledRowLabel' },
            description: 'Shown in a grid, in the order the work runs.',
          },
        },
      ],
    },
    {
      name: 'markets',
      type: 'group',
      label: 'Where we ship',
      fields: [
        eyebrowField(),
        headingField(),
        {
          ...linkedList(
            'paragraphs',
            [{ name: 'text', type: 'textarea', required: true }],
            'Paragraph',
          ),
          admin: { components: { RowLabel: '@/components/admin/RowLabels#TextRowLabel' } },
        },
        {
          name: 'listHeading',
          type: 'text',
          required: true,
          admin: { description: 'The label above the country chips.' },
        },
        phraseList('countries', 'Market', 'One chip each. Order is the order they appear.'),
      ],
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Talk to the mill',
      fields: [
        eyebrowField(),
        headingField(),
        {
          ...linkedList(
            'channels',
            [
              { name: 'label', type: 'text', required: true },
              {
                name: 'url',
                type: 'text',
                required: true,
                admin: { description: 'A wa.me link, or a mailto: address.' },
              },
              { name: 'description', type: 'text', required: true },
            ],
            'Channel',
          ),
          admin: {
            components: { RowLabel: '@/components/admin/RowLabels#SpecificationRowLabel' },
            description: 'WhatsApp and the sales desk email, in the order they are offered.',
          },
        },
        action('primaryAction', 'Quotation button'),
        {
          name: 'checklistHeading',
          type: 'text',
          required: true,
          admin: { description: 'Such as "Put this in your first message".' },
        },
        phraseList('checklist', 'Checklist line', 'What a buyer should send in a first message.'),
        {
          name: 'checklistFootnote',
          type: 'textarea',
          required: true,
          admin: { description: 'The line under the checklist, for buyers without a spec sheet.' },
        },
        {
          name: 'officeHeading',
          type: 'text',
          required: true,
          admin: { description: 'Heading above the office address.' },
        },
        {
          name: 'factoryHeading',
          type: 'text',
          required: true,
          admin: { description: 'Heading above the factory address.' },
        },
      ],
    },
  ],
}
