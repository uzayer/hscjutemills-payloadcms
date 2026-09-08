import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import type { Product } from '@/payload-types'

import { cn } from '@/utilities/ui'

import { MediaImage } from './MediaImage'
import { SpecList } from './SpecList'

/** The catalogue card carries the first six specifications of the first group. */
const CARD_SPECIFICATIONS = 6

/**
 * A product as the catalogue shows it: a stage label, the name, one sentence, its
 * headline figures, and the trade names it is bought under.
 *
 * The mill's design is typographic and carries no photography, so the card renders
 * without an image by default. A product that has one shows it above the name — the
 * layout accommodates both rather than requiring either.
 */
export const ProductCard: React.FC<{
  className?: string
  index?: number
  product: Product
}> = ({ className, index, product }) => {
  const category = typeof product.category === 'object' ? product.category : null
  const specifications = (product.specificationGroups?.[0]?.specifications ?? []).slice(
    0,
    CARD_SPECIFICATIONS,
  )

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col border border-border bg-card px-[26px] pt-[26px] pb-[22px] shadow-[var(--mill-shadow)] transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5',
        className,
      )}
    >
      {product.image ? (
        <div className="mb-5 aspect-[4/3] overflow-hidden border border-border">
          <MediaImage
            className="transition-transform duration-300 group-hover:scale-[1.03]"
            media={product.image}
          />
        </div>
      ) : null}

      <p className="mill-label">
        {index ? `${String(index).padStart(2, '0')} · ` : ''}
        {category?.title}
      </p>

      <h3 className="mt-2 text-[22px] font-bold">
        <Link className="after:absolute after:inset-0" href={`/products/${product.slug}`}>
          {product.name}
        </Link>
      </h3>

      <p className="mt-3 text-base text-ink-2">{product.shortDescription}</p>

      <SpecList className="mt-5" specifications={specifications} />

      {product.tags?.length ? (
        <ul className="mt-[18px] flex flex-wrap gap-[7px]">
          {product.tags.map((tag) => (
            <li
              className="border border-border bg-chip px-2.5 py-1 font-[family-name:var(--font-condensed)] text-[11.5px] font-semibold tracking-[0.1em] text-ink-2 uppercase"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <p className="mt-5 flex items-center gap-1.5 font-sans text-sm font-semibold text-fibre">
        Full specification
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </p>
    </article>
  )
}
