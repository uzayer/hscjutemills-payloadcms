import React from 'react'

import type { Product, ProductCategory } from '@/payload-types'

import { Reveal } from '@/components/motion/reveal'

import { Wrap } from './HomeSections'
import { ProductCard } from './ProductCard'

/**
 * The catalogue, one section per category in the mill's own order — spinning first,
 * then what is carded off it, then cloth, then sacks.
 *
 * Products carry a relationship to a category document, so grouping keys off the
 * category's id rather than a string that has to match its name character for character.
 */
export const ProductCategoryGrid: React.FC<{
  categories: ProductCategory[]
  heading: string
  intro: string
  products: Product[]
}> = ({ categories, heading, intro, products }) => {
  const productsByCategory = new Map<number, Product[]>()

  for (const product of products) {
    const categoryId = typeof product.category === 'object' ? product.category.id : product.category
    const existing = productsByCategory.get(categoryId)
    if (existing) {
      existing.push(product)
    } else {
      productsByCategory.set(categoryId, [product])
    }
  }

  const sections = categories.flatMap((category) => {
    const categoryProducts = productsByCategory.get(category.id)
    return categoryProducts && categoryProducts.length > 0
      ? [{ category, products: categoryProducts }]
      : []
  })

  return (
    <>
      <section className="border-b border-border py-[60px]">
        <Wrap>
          <p className="mill-label">Product range</p>
          <h1 className="mt-2.5 max-w-[20ch] text-[clamp(32px,5vw,54px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
            {heading}
          </h1>
          <p className="mt-4 max-w-[62ch] text-lg text-ink-2">{intro}</p>
        </Wrap>
      </section>

      {sections.map(({ category, products: categoryProducts }, sectionIndex) => (
        <section
          className={
            sectionIndex % 2 === 1 ? 'border-y border-border bg-paper-2 py-[60px]' : 'py-[60px]'
          }
          id={category.slug ?? undefined}
          key={category.id}
          style={{ scrollMarginTop: '60px' }}
        >
          <Wrap>
            <div className="mb-[38px] max-w-[62ch]">
              <p className="mill-label">{String(sectionIndex + 1).padStart(2, '0')}</p>
              <h2 className="mt-2.5 text-[clamp(24px,3vw,32px)] font-bold">{category.title}</h2>
              <p className="mt-3 text-ink-2">{category.description}</p>
            </div>
            <div className="grid gap-[22px] [grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr))]">
              {categoryProducts.map((product, index) => (
                <Reveal delay={Math.min(index, 3) * 0.05} key={product.id}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </Wrap>
        </section>
      ))}
    </>
  )
}
