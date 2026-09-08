import Link from 'next/link'
import React from 'react'

import { Action } from '@/components/site/Action'
import { MediaImage } from '@/components/site/MediaImage'
import { MillMark } from '@/components/site/MillMark'
import { WhatsAppIcon } from '@/components/site/WhatsAppIcon'
import { getCachedGlobal } from '@/utilities/getGlobals'

/**
 * The mill's navigation: a brand lock, three links to the sections of the home page,
 * and the WhatsApp button that is how buyers actually reach the sales desk.
 *
 * Deliberately flat — no dropdowns and no mobile sheet. The site is one page plus a
 * catalogue, and the reference the owner wrote hides the links below 760px rather than
 * folding them into a menu, leaving the one action that matters.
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
    <header className="sticky top-0 z-40 border-b border-border bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] backdrop-blur-[10px]">
      <div className="mx-auto flex min-h-[60px] w-full max-w-[1080px] items-center gap-4 px-6">
        <Link className="flex items-center gap-3" href="/">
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
          <span className="font-[family-name:var(--font-condensed)] text-[15px] leading-[1.15] font-bold tracking-[0.1em] uppercase">
            {brandName}
            <span className="block text-[11px] font-semibold tracking-[0.22em] text-muted-foreground">
              {company.address.locality} · Bangladesh
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="ml-auto flex items-center gap-[22px]">
          {navItems.map((item) => (
            <Link
              className="hidden font-sans text-sm font-semibold text-ink-2 transition-colors hover:text-fibre md:inline"
              href={item.url}
              key={item.id ?? item.url}
            >
              {item.label}
            </Link>
          ))}
          <Action
            action={{ label: header.ctaLabel, url: header.ctaUrl }}
            className="h-auto px-[15px] py-2.5 text-sm"
            leading={<WhatsAppIcon />}
            variant="mill"
          />
        </nav>
      </div>
    </header>
  )
}
