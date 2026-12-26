import type { GlobalConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

import { revalidateCompany } from './hooks/revalidateCompany'

/**
 * The mill's own details. Shared Site Content: the header, footer, the contact section,
 * the hero stamp, the mill fact sheet, and the structured data every page publishes all
 * read from here, so the addresses and phone number are written down once.
 */
export const Company: GlobalConfig = {
  slug: 'company',
  label: 'Company details',
  access: { read: () => true, update: authenticated },
  admin: { group: 'Site content' },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: { description: 'One or two sentences. Used in the footer and in search results.' },
    },
    {
      name: 'address',
      type: 'group',
      label: 'Office address',
      admin: { description: 'The commercial office in Khalishpur. Used in structured data.' },
      fields: [
        { name: 'line1', type: 'text', required: true },
        { name: 'line2', type: 'text', required: true },
        { name: 'locality', type: 'text', required: true },
        { name: 'postalCode', type: 'text', required: true },
        {
          name: 'countryCode',
          type: 'text',
          required: true,
          admin: { description: 'Two-letter country code, such as BD.' },
        },
      ],
    },
    {
      name: 'factoryAddress',
      type: 'group',
      label: 'Factory address',
      admin: {
        description:
          'The mill itself. Shown beside the office address in the contact section; a buyer asking to visit is asking about this one.',
      },
      fields: [
        { name: 'line1', type: 'text', required: true },
        { name: 'line2', type: 'text' },
        { name: 'locality', type: 'text', required: true },
        {
          name: 'countryCode',
          type: 'text',
          required: true,
          admin: { description: 'Two-letter country code, such as BD.' },
        },
      ],
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      admin: { description: 'As buyers should read it, such as +880 1410 876123.' },
    },
    {
      name: 'phoneE164',
      type: 'text',
      required: true,
      admin: { description: 'Digits only with the country code, for dial links: +8801410876123.' },
    },
    { name: 'email', type: 'email', required: true },
    {
      name: 'website',
      type: 'group',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    { name: 'whatsappUrl', type: 'text', required: true },
    {
      name: 'socialLinks',
      type: 'array',
      labels: { singular: 'Social link', plural: 'Social links' },
      fields: [
        {
          name: 'network',
          type: 'select',
          required: true,
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'X (Twitter)', value: 'twitter' },
          ],
        },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'tradeTerms',
      type: 'array',
      labels: { singular: 'Trade term', plural: 'Trade terms' },
      admin: {
        components: { RowLabel: '@/components/admin/RowLabels#SpecificationRowLabel' },
        description:
          'Terms that are the same for every product — Incoterms, payment, port of loading. Written down once here and appended to every product specification sheet, rather than re-entered on each product.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
            { name: 'value', type: 'text', required: true, admin: { width: '60%' } },
          ],
        },
      ],
    },
    {
      name: 'millFacts',
      type: 'array',
      labels: { singular: 'Mill fact', plural: 'Mill facts' },
      admin: {
        components: { RowLabel: '@/components/admin/RowLabels#SpecificationRowLabel' },
        description:
          'The fact sheet beside The Mill on the home page — production, factory, office, batching, ports, terms. The hero stamp is a separate, shorter list on the Home page itself: it abbreviates these facts for a first glance rather than repeating them, so the two are written and edited apart.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '40%' } },
            { name: 'value', type: 'text', required: true, admin: { width: '60%' } },
          ],
        },
      ],
    },
  ],
  hooks: { afterChange: [revalidateCompany] },
  versions: false,
  authorship: false,
}
