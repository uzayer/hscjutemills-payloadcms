import React from 'react'

import type { Company, Product } from '@/payload-types'

import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/utilities/ui'

import { Wrap } from './HomeSections'
import { VariantTable } from './SpecList'

type SpecificationGroup = NonNullable<Product['specificationGroups']>[number]
type Variant = NonNullable<Product['variants']>[number]
type Specification = NonNullable<SpecificationGroup['specifications']>[number]
type TradeTerm = NonNullable<Company['tradeTerms']>[number]

/**
 * Incoterms, payment terms and port of loading are the same on every product, so they
 * are held once on the Company global rather than re-entered on each product. They
 * render as a final group alongside the product's own.
 */
const TRADE_TERMS_HEADING = 'Trade terms'
const TRADE_TERMS_DESCRIPTION = 'The same on every order. Confirmed on the proforma invoice.'

/** How many highlighted specifications the strip under the product name carries. */
const HERO_SPECIFICATIONS = 4

const SpecRow: React.FC<{ spec: Pick<Specification, 'highlight' | 'label' | 'value'> }> = ({
  spec,
}) => (
  <div
    className={cn(
      'grid items-baseline gap-1 border-b border-border px-5 py-3 last:border-b-0 sm:grid-cols-[minmax(150px,0.85fr)_1.15fr] sm:gap-5',
      spec.highlight ? 'bg-muted/50' : undefined,
    )}
  >
    <dt className="font-[family-name:var(--font-condensed)] text-xs font-semibold tracking-[0.13em] text-muted-foreground uppercase">
      {spec.label}
    </dt>
    <dd className="m-0 text-[15.5px] leading-snug [font-variant-numeric:tabular-nums]">
      {spec.value}
    </dd>
  </div>
)

/**
 * The strip under the product name. Fed by the first few specifications the Site
 * Administrator marked as highlighted, in the order they appear — the same rows that
 * shade in the specification table below.
 */
export const ProductHeroSpecs: React.FC<{
  specificationGroups?: SpecificationGroup[] | null
}> = ({ specificationGroups }) => {
  const heroSpecs = (specificationGroups ?? [])
    .flatMap((group) => group.specifications ?? [])
    .filter((spec) => spec.highlight)
    .slice(0, HERO_SPECIFICATIONS)

  return heroSpecs.length > 0 ? (
    <dl className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2">
      {heroSpecs.map((spec) => (
        <div className="bg-card p-4" key={spec.id ?? spec.label}>
          <dt className="font-[family-name:var(--font-condensed)] text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            {spec.label}
          </dt>
          <dd className="m-0 mt-2 font-sans text-base font-bold [font-variant-numeric:tabular-nums]">
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  ) : null
}

const SpecGroup: React.FC<{
  description?: null | string
  name: string
  specifications: Array<
    Pick<Specification, 'highlight' | 'label' | 'value'> & { id?: null | string }
  >
}> = ({ description, name, specifications }) => (
  <article className="h-full border border-border bg-card shadow-[var(--mill-shadow)]">
    <div className="border-b border-border bg-muted/60 px-5 py-4">
      <h3 className="font-sans text-lg font-bold">{name}</h3>
      {description ? <p className="mt-2 text-sm leading-6 text-ink-2">{description}</p> : null}
    </div>
    <dl>
      {specifications.map((spec, index) => (
        <SpecRow key={spec.id ?? `${spec.label}-${index}`} spec={spec} />
      ))}
    </dl>
  </article>
)

/**
 * The specification sheet: the product's own groups, the shared trade terms, and —
 * where the product has them — its variants as a matrix, the same table the home page
 * draws its range and size charts from.
 */
export const ProductSpecsSection: React.FC<{
  specificationGroups?: SpecificationGroup[] | null
  tradeTerms?: TradeTerm[] | null
  variantsLabel?: string
  variants?: null | Variant[]
}> = ({ specificationGroups, tradeTerms, variants, variantsLabel = 'Variant' }) => {
  const groups = specificationGroups ?? []
  const terms = tradeTerms ?? []
  const hasVariants = Boolean(variants && variants.length > 0)

  return (
    <section className="border-t border-border bg-paper-2 py-[78px]">
      <Wrap>
        <Reveal direction="none">
          <p className="mill-label">Specification sheet</p>
          <h2 className="mt-2.5 text-[clamp(27px,3.6vw,38px)] font-bold">
            Everything we quote against
          </h2>
        </Reveal>

        <Reveal className="mt-9 grid gap-5 lg:grid-cols-2" stagger={0.03} staggerDelay={0.05}>
          {groups.map((group) => (
            <SpecGroup
              description={group.description}
              key={group.id ?? group.name}
              name={group.name}
              specifications={group.specifications ?? []}
            />
          ))}
          {terms.length > 0 ? (
            <SpecGroup
              description={TRADE_TERMS_DESCRIPTION}
              name={TRADE_TERMS_HEADING}
              specifications={terms}
            />
          ) : null}
        </Reveal>

        {hasVariants ? (
          <Reveal className="mt-14" delay={0.1} direction="none">
            <h3 className="mb-4 font-sans text-xl font-bold">
              {variants!.length} {variantsLabel.toLowerCase()}s
            </h3>
            <VariantTable firstColumnLabel={variantsLabel} variants={variants!} />
          </Reveal>
        ) : null}
      </Wrap>
    </section>
  )
}
