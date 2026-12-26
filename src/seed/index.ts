import 'dotenv/config'

import { getPayload } from 'payload'

import config from '@payload-config'

import { company, footer, header } from './data/company'
import { homePage } from './data/home'
import { productCategories, products, type SeedProduct } from './data/products'

/**
 * Seeds the CMS from `src/seed/data/`, which is a transcription of
 * `reference/index.html` — the page the mill's owner wrote and the canonical source
 * for every figure on this site.
 *
 * Idempotent by design: each document is matched on its natural key and updated in
 * place, so a re-run corrects drift rather than duplicating the catalogue. That also
 * means a re-run overwrites edits made in the admin panel: treat this file, not the
 * admin panel, as the way to change seeded content.
 *
 * Stop the dev server first. Both write to the same SQLite file and the seeder will
 * otherwise block on the lock with no output.
 */

const payload = await getPayload({ config })

const toSpecifications = (
  specifications: SeedProduct['specificationGroups'][number]['specifications'],
) =>
  specifications.map((specification) => ({
    highlight: specification.highlight ?? false,
    label: specification.label,
    value: specification.value,
  }))

/** Finds one published document by a unique field, or creates it. */
const upsert = async <T extends 'pages' | 'product-categories' | 'products'>(
  collection: T,
  where: Record<string, unknown>,
  data: Record<string, unknown>,
) => {
  const existing = await payload.find({
    collection,
    depth: 0,
    draft: true,
    limit: 1,
    pagination: false,
    where: where as never,
    overrideAccess: true,
  })

  const document = existing.docs[0]

  return document
    ? await payload.update({
        collection,
        id: document.id,
        data: { ...data, _status: 'published' } as never,
        context: { disableRevalidate: true },
        overrideAccess: true,
      })
    : await payload.create({
        collection,
        data: { ...data, _status: 'published' } as never,
        context: { disableRevalidate: true },
        overrideAccess: true,
      })
}

// ---------------------------------------------------------------- Shared Site Content

await payload.updateGlobal({
  slug: 'company',
  data: company as never,
  context: { disableRevalidate: true },
  overrideAccess: true,
})
payload.logger.info('Company details written.')

await payload.updateGlobal({
  slug: 'header',
  data: header as never,
  context: { disableRevalidate: true },
  overrideAccess: true,
})
await payload.updateGlobal({
  slug: 'footer',
  data: footer as never,
  context: { disableRevalidate: true },
  overrideAccess: true,
})
payload.logger.info('Header and Footer written.')

// -------------------------------------------------------------------- Product Catalog

const categoryIds = new Map<string, number | string>()

for (const category of productCategories) {
  const document = await upsert(
    'product-categories',
    { title: { equals: category.title } },
    category,
  )
  categoryIds.set(category.title, document.id)
}
payload.logger.info(`Wrote ${categoryIds.size} Product Categories.`)

for (const product of products) {
  const category = categoryIds.get(product.category)
  if (!category) throw new Error(`Product "${product.name}" names an unknown category.`)

  await upsert(
    'products',
    { name: { equals: product.name } },
    {
      applications: product.applications ?? [],
      buyerChecklist: product.buyerChecklist ?? [],
      category,
      customization: product.customization ?? [],
      name: product.name,
      order: product.order,
      overview: product.overview.map((paragraph) => ({ paragraph })),
      shortDescription: product.shortDescription,
      slug: product.slug,
      slugLock: true,
      specificationGroups: product.specificationGroups.map((group) => ({
        description: group.description ?? null,
        name: group.name,
        specifications: toSpecifications(group.specifications),
      })),
      tags: product.tags,
      variants: (product.variants ?? []).map((variant) => ({
        description: variant.description ?? null,
        name: variant.name,
        specifications: toSpecifications(variant.specifications),
      })),
    },
  )
}
payload.logger.info(`Wrote ${products.length} Products.`)

// ------------------------------------------------------------------------- Site Pages

await upsert('pages', { pageType: { equals: 'home' } }, { pageType: 'home', ...homePage })
payload.logger.info('Home Site Page written.')

payload.logger.info('Seed complete. Run `rm -rf .next` before starting the dev server.')

process.exit(0)
