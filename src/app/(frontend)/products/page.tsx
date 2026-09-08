import type { Metadata } from 'next'

import { MillCta } from '@/components/site/MillCta'
import { ProductCategoryGrid } from '@/components/site/ProductCategoryGrid'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getProductCategories, getPublishedProducts } from '@/utilities/products'
import { JsonLd, buildItemListLd } from '@/utilities/structuredData'

/**
 * The catalogue has no Site Page group of its own: the home page already carries the
 * range in full, and this route exists so each product has a parent and a place to be
 * linked from. Its copy is fixed here rather than made editable for one heading.
 */
const PAGE = {
  title: 'Products — Hazrat Shah Chandrapuri Jute Mills',
  description:
    'Food grade jute yarn and twine, jute sliver, hessian cloth, B-Twill and gunny cloth, and hessian, B-Twill and gunny sacks, milled in Dumuria, Khulna.',
  heading: 'Yarn, cloth and sacks',
  intro:
    'Six lines cover almost every order we ship. They follow the mill in order: what comes off the spinning side first, then the cloth woven from it, then the sacks cut from that cloth.',
}

export const metadata: Metadata = {
  alternates: { canonical: '/products' },
  description: PAGE.description,
  title: PAGE.title,
}

export default async function ProductsPage() {
  const [{ docs: products }, { docs: categories }, company] = await Promise.all([
    getPublishedProducts(),
    getProductCategories(),
    getCachedGlobal('company')(),
  ])

  return (
    <main className="bg-background text-foreground">
      <JsonLd data={buildItemListLd(PAGE.title, products)} />
      <ProductCategoryGrid
        categories={categories}
        heading={PAGE.heading}
        intro={PAGE.intro}
        products={products}
      />
      <MillCta company={company} />
    </main>
  )
}
