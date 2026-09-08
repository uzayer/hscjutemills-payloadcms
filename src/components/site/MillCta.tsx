import React from 'react'

import type { Company } from '@/payload-types'

import { Action } from './Action'
import { WeaveCanvas } from './WeaveCanvas'
import { WhatsAppIcon } from './WhatsAppIcon'
import { Wrap } from './HomeSections'

/**
 * The closing band on the catalogue and product pages.
 *
 * Built entirely from Company details rather than from a per-page call-to-action
 * group: the mill has one sales desk and one way of being reached, and the home page's
 * contact section already carries the long form. Nothing here needs editing separately.
 */
export const MillCta: React.FC<{
  company: Company
  heading?: string
}> = ({ company, heading = 'Send your specification. We reply the same working day.' }) => (
  <section className="relative overflow-hidden border-t-[3px] border-fibre bg-mill py-[60px] text-mill-ink">
    <WeaveCanvas className="opacity-40" />
    <Wrap className="relative">
      <p className="mill-label text-fibre-2">Talk to the mill</p>
      <h2 className="mt-2.5 max-w-[24ch] text-[clamp(26px,3.4vw,36px)] font-extrabold tracking-[-0.02em]">
        {heading}
      </h2>
      <div className="mt-7 flex flex-wrap gap-3">
        <Action
          action={{ label: `WhatsApp · ${company.phone}`, url: company.whatsappUrl }}
          className="h-auto px-5 py-3"
          variant="mill"
        >
          <WhatsAppIcon />
        </Action>
        <Action
          action={{ label: company.email, url: `mailto:${company.email}?subject=Jute%20inquiry` }}
          className="h-auto px-5 py-3"
          variant="millGhost"
        />
      </div>
    </Wrap>
  </section>
)
