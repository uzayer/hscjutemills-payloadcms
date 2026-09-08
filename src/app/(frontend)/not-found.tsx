import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Wrap } from '@/components/site/HomeSections'

export const metadata: Metadata = {
  robots: { follow: false, index: false },
  title: 'Page not found — Hazrat Shah Chandrapuri Jute Mills',
}

export default function NotFound() {
  return (
    <main className="bg-background text-foreground">
      <Wrap className="py-24">
        <p className="mill-label">404</p>
        <h1 className="mt-2.5 text-[clamp(32px,5vw,54px)] font-extrabold tracking-[-0.025em]">
          Page not found
        </h1>
        <p className="mt-4 max-w-[48ch] text-lg text-ink-2">
          That page does not exist, or has moved. The product range is the best place to start.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            className="border border-border bg-card px-5 py-3 font-sans text-[15px] font-bold transition-transform [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
            href="/products"
          >
            Browse the product range
          </Link>
          <Link
            className="border border-border px-5 py-3 font-sans text-[15px] font-bold transition-transform [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-px"
            href="/#contact"
          >
            Talk to the mill
          </Link>
        </div>
      </Wrap>
    </main>
  )
}
