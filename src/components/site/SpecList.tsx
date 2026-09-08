import React from 'react'

import type { Product } from '@/payload-types'

import { cn } from '@/utilities/ui'

type Specification = { id?: null | string; label: string; value: string }
type Variant = NonNullable<Product['variants']>[number]

/**
 * A label · · · value list, the shape the mill's own page uses for every short set of
 * figures — a product card, the hero stamp, a variant summary. The dot leader is drawn
 * by `.mill-spec` in globals.css; it needs a real element to stretch between the two.
 */
export const SpecList: React.FC<{
  className?: string
  specifications: Specification[]
}> = ({ className, specifications }) =>
  specifications.length > 0 ? (
    <dl className={cn('mill-spec', className)}>
      {specifications.map((specification, index) => (
        <div key={specification.id ?? `${specification.label}-${index}`}>
          <dt>{specification.label}</dt>
          <span aria-hidden className="mill-dots" />
          <dd>{specification.value}</dd>
        </div>
      ))}
    </dl>
  ) : null

/** A ruled two-column fact sheet: wider labels, no leader, used for prose-length values. */
export const FactSheet: React.FC<{
  className?: string
  facts: Specification[]
}> = ({ className, facts }) =>
  facts.length > 0 ? (
    <dl className={cn('mill-facts', className)}>
      {facts.map((fact, index) => (
        <div key={fact.id ?? `${fact.label}-${index}`}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  ) : null

/**
 * The hero stamp: the same pairs as a fact sheet, but set label over value with no
 * rules between them, the way a shipping mark is stencilled. Deliberately a separate
 * component rather than a restyled `FactSheet` — the two are read differently and the
 * plain-CSS rules of one would have to be unpicked to become the other.
 */
export const StampSheet: React.FC<{
  className?: string
  facts: Specification[]
}> = ({ className, facts }) =>
  facts.length > 0 ? (
    <dl className={cn('mill-stamp', className)}>
      {facts.map((fact, index) => (
        <React.Fragment key={fact.id ?? `${fact.label}-${index}`}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  ) : null

/**
 * Variants rendered as a matrix. Every variant of a product is entered with the same
 * specification labels, so the labels of the first row become the column heads and each
 * variant becomes a row — which is why the range and size tables are held as variants
 * rather than as page content.
 *
 * Rows whose labels differ from the first variant's are still placed by label, so a
 * variant missing one specification leaves a gap rather than shifting the columns.
 */
export const VariantTable: React.FC<{
  className?: string
  firstColumnLabel: string
  variants: Variant[]
}> = ({ className, firstColumnLabel, variants }) => {
  const columns = variants[0]?.specifications?.map((specification) => specification.label) ?? []

  if (variants.length === 0 || columns.length === 0) return null

  return (
    <div
      className={cn(
        'overflow-x-auto border border-border bg-card shadow-[var(--mill-shadow)]',
        className,
      )}
    >
      <table className="mill-table">
        <thead>
          <tr>
            <th scope="col">{firstColumnLabel}</th>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {variants.map((variant) => {
            const byLabel = new Map(
              (variant.specifications ?? []).map((specification) => [
                specification.label,
                specification.value,
              ]),
            )

            return (
              <tr key={variant.id ?? variant.name}>
                <td>{variant.name}</td>
                {columns.map((column) => (
                  <td key={column}>{byLabel.get(column) ?? '—'}</td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
