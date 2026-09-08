import Link from 'next/link'
import React from 'react'

import { MillMark } from '@/components/site/MillMark'
import { getCachedGlobal } from '@/utilities/getGlobals'

/**
 * One line: who the mill is, and how to reach it. The address, phone and email come
 * from Company details rather than being repeated here, so a change to the sales desk
 * number reaches the footer, the header, the contact section and the structured data
 * from one place.
 *
 * Footer columns exist in the CMS but are left empty by the seed — the mill's site is
 * one page, and a column of links to its own anchors would be noise. Add columns in
 * the admin panel if that changes.
 */
export async function Footer() {
  const [footer, company] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getCachedGlobal('company')(),
  ])

  const columns = footer.columns ?? []

  return (
    <footer className="mt-auto bg-background py-[26px] text-sm text-muted-foreground">
      <div className="mx-auto w-full max-w-[1080px] px-6">
        {columns.length > 0 ? (
          <div className="mb-8 grid gap-8 border-b border-border pb-8 sm:grid-cols-2 md:grid-cols-4">
            {columns.map((column) => (
              <div key={column.id ?? column.heading}>
                <h2 className="mill-label mb-3">{column.heading}</h2>
                <ul className="space-y-2">
                  {column.links?.map((link) => (
                    <li key={link.id ?? link.url}>
                      <Link className="hover:text-fibre" href={link.url}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-3 text-foreground">
            <MillMark className="size-7" />
            {company.name} · {footer.tagline}
          </span>
          <span>
            <a className="hover:text-fibre" href={`mailto:${company.email}`}>
              {company.email}
            </a>
            {' · '}
            <a className="hover:text-fibre" href={`tel:${company.phoneE164}`}>
              {company.phone}
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
