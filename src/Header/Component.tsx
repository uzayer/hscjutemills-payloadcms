import Link from 'next/link'
import React from 'react'

import { Action } from '@/components/site/Action'
import { MediaImage } from '@/components/site/MediaImage'
import { MillMark } from '@/components/site/MillMark'
import { WhatsAppIcon } from '@/components/site/WhatsAppIcon'
import { getCachedGlobal } from '@/utilities/getGlobals'

import { MobileNav } from './MobileNav'

/**
 * The mill's navigation: a brand lock, three links to the sections of the home page,
 * and the WhatsApp button that is how buyers actually reach the sales desk.
 *
 * Deliberately flat — no dropdowns. The reference hides its links below 760px, which
 * worked when all three were anchors on the same page; here they sit behind a
 * disclosure instead, because the catalogue is a real route.
 */
export async function Header() {
  const [header, company] = await Promise.all([
    getCachedGlobal('header', 2)(),
    getCachedGlobal('company')(),
  ])

  const navItems = header.navItems ?? []
  // The reference sets the brand lock without the legal suffix; the footer carries it.
  const brandName = company.name.replace(/\s+Ltd\.?$/, '')

  return (
    <header className="sticky top-0 z-40 relative border-b border-border bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur-[10px]">
      <div className="mx-auto flex min-h-[60px] w-full max-w-[1080px] items-center gap-3 px-6 wide:gap-4">
        <Link className="flex min-w-0 items-center gap-3" href="/">
          {header.logo ? (
            <MediaImage
              alt={company.name}
              className="h-9 w-auto object-contain"
              loading="eager"
              media={header.logo}
            />
          ) : (
            <MillMark />
          )}
          <span className="min-w-0 font-[family-name:var(--font-condensed)] text-[13px] leading-[1.15] font-bold tracking-[0.08em] uppercase wide:text-[15px] wide:tracking-[0.1em]">
            {brandName}
            <span className="block text-[11px] font-semibold tracking-[0.22em] text-muted-foreground">
              {company.address.locality} · Bangladesh
            </span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-[22px]">
          <nav aria-label="Main navigation" className="hidden items-center gap-[22px] wide:flex">
            {navItems.map((item) => (
              <Link
                className="flex min-h-11 items-center font-sans text-sm font-semibold text-ink-2 transition-colors hover:text-fibre"
                href={item.url}
                key={item.id ?? item.url}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Action
            action={{ label: header.ctaLabel, url: header.ctaUrl }}
            className="h-11 shrink-0 px-3 text-sm wide:h-auto wide:px-[15px] wide:py-2.5"
            labelClassName="hidden wide:inline"
            leading={<WhatsAppIcon />}
            variant="mill"
          />
          <MobileNav navItems={navItems} />
        </div>
      </div>
    </header>
  )
}
