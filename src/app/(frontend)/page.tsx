import type { Metadata } from 'next'

import { draftMode } from 'next/headers'
import React from 'react'

import { LivePreviewListener } from '@/components/LivePreviewListener'

import {
  HomeContact,
  HomeHero,
  HomeMarkets,
  HomeMill,
  HomeProcess,
  HomeProducts,
  HomeYarn,
} from '@/components/site/HomeSections'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getPublishedProducts } from '@/utilities/products'
import { requireSitePage } from '@/utilities/sitePages'
import { JsonLd, buildItemListLd } from '@/utilities/structuredData'

/**
 * The category whose products fill the sack specification chart, and the product whose
 * variants fill the yarn grade table. Both tables are drawn from the catalogue rather
 * than re-entered as page content, so these two names are the join between them.
 */
const SACK_CATEGORY = 'Sacks'
const YARN_PRODUCT = 'Jute yarn & twine'

export async function generateMetadata(): Promise<Metadata> {
  const page = await requireSitePage('home')

  return { alternates: { canonical: '/' }, description: page.description, title: page.title }
}

export default async function HomePage() {
  const { isEnabled: draft } = await draftMode()
  const [page, company, { docs: products }] = await Promise.all([
    requireSitePage('home', draft),
    getCachedGlobal('company')(),
    getPublishedProducts(),
  ])

  const home = page.home

  if (!home) throw new Error('The Home Site Page is missing its content.')

  const sackProducts = products.filter(
    (product) => typeof product.category === 'object' && product.category.title === SACK_CATEGORY,
  )
  const yarnProduct = products.find((product) => product.name === YARN_PRODUCT)

  return (
    <main className="bg-background text-foreground">
      {draft ? <LivePreviewListener /> : null}
      <JsonLd data={buildItemListLd(page.title, products)} />
      <HomeHero hero={home.hero} />
      <HomeMill mill={home.mill} millFacts={company.millFacts} />
      <HomeProducts products={home.products} sackProducts={sackProducts} showcased={products} />
      <HomeYarn yarn={home.yarn} yarnProduct={yarnProduct} />
      <HomeProcess process={home.process} />
      <HomeMarkets markets={home.markets} />
      <HomeContact company={company} contact={home.contact} />
    </main>
  )
}
