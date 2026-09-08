'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

type NavItem = { id?: null | string; label: string; url: string }

/**
 * The navigation for phones.
 *
 * The reference simply hides its links below 760px, which worked when every one of
 * them was an anchor to a section further down the same page. This site has real
 * routes — the catalogue and six product pages — so hiding them would leave a phone
 * with no way to reach anything but WhatsApp.
 *
 * A disclosure rather than a full-screen sheet: three links do not need one, and the
 * panel can sit under the bar without covering the page.
 */
export const MobileNav: React.FC<{ navItems: NavItem[] }> = ({ navItems }) => {
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()

  // A link to an anchor on a page you are already on does not navigate, so the panel
  // has to close itself rather than wait for a route change.
  React.useEffect(() => {
    setOpen(false)
  }, [pathname])

  React.useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (navItems.length === 0) return null

  return (
    <div className="wide:hidden">
      <button
        aria-controls="mobile-nav"
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="flex size-11 items-center justify-center border border-border text-foreground transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:text-fibre"
        onClick={() => setOpen((wasOpen) => !wasOpen)}
        type="button"
      >
        {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
      </button>

      <div
        className="absolute inset-x-0 top-full border-b border-border bg-background shadow-[var(--mill-shadow)]"
        hidden={!open}
        id="mobile-nav"
      >
        <nav aria-label="Main navigation">
          <ul>
            {navItems.map((item) => (
              <li className="border-b border-border last:border-b-0" key={item.id ?? item.url}>
                <Link
                  className="flex min-h-14 items-center px-6 font-sans text-base font-semibold text-ink-2 transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:text-fibre"
                  href={item.url}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="border-t border-border">
              <Link
                className="flex min-h-14 items-center px-6 font-sans text-base font-semibold text-ink-2 transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:text-fibre"
                href="/products"
                onClick={() => setOpen(false)}
              >
                Full catalogue
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
