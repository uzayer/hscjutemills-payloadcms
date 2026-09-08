import React from 'react'

import type { Company, Page, Product } from '@/payload-types'

import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/utilities/ui'

import { Action } from './Action'
import { MillMark } from './MillMark'
import { ProductCard } from './ProductCard'
import { FactSheet, VariantTable } from './SpecList'
import { WeaveCanvas } from './WeaveCanvas'
import { WhatsAppIcon } from './WhatsAppIcon'

type Home = NonNullable<Page['home']>

/** The 1080px measure every section on the mill's page is set to. */
export const Wrap: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => <div className={cn('mx-auto w-full max-w-[1080px] px-6', className)}>{children}</div>

/** Eyebrow, heading, and an optional lede, at the 62ch measure the reference uses. */
const SectionHead: React.FC<{
  eyebrow: string
  heading: string
  lede?: null | string
}> = ({ eyebrow, heading, lede }) => (
  <div className="mb-[38px] max-w-[62ch]">
    <p className="mill-label">{eyebrow}</p>
    <h2 className="mt-2.5 text-[clamp(27px,3.6vw,38px)] font-bold">{heading}</h2>
    {lede ? <p className="mt-3.5 text-lg text-ink-2">{lede}</p> : null}
  </div>
)

export const HomeHero: React.FC<{ hero: Home['hero'] }> = ({ hero }) => (
  <section className="relative overflow-hidden border-b-[3px] border-fibre bg-mill text-mill-ink">
    <WeaveCanvas className="opacity-50" />
    <Wrap className="relative pt-[52px] md:pt-[74px]">
      <div className="grid items-start gap-9 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-end md:gap-12">
        <div>
          <Reveal direction="none" eager>
            <MillMark className="mb-[22px] size-[52px]" />
            <p className="mill-label text-fibre-2">{hero.eyebrow}</p>
            <h1 className="mt-4.5 text-[clamp(38px,6.6vw,70px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
              {hero.heading}
              <span className="block text-fibre-2">{hero.headingEmphasis}</span>
            </h1>
            <p className="mt-5 max-w-[34ch] text-[19px] text-mill-ink/80">{hero.subtext}</p>
          </Reveal>
          <Reveal className="mt-7 flex flex-wrap gap-3" delay={0.08} direction="none" eager>
            <Action action={hero.primaryAction} className="h-auto px-5 py-3" variant="mill">
              <WhatsAppIcon />
            </Action>
            <Action
              action={hero.secondaryAction}
              className="h-auto px-5 py-3"
              variant="millGhost"
            />
          </Reveal>
        </div>
        {hero.stamp?.length ? (
          <Reveal delay={0.12} direction="none" eager>
            <FactSheet
              className="mb-1.5 border-t-0 border border-mill-ink/30 px-[22px] py-5 [&>div]:grid-cols-1 [&>div]:gap-0.5 [&>div]:border-b-0 [&>div]:py-0 [&>div]:pb-4 [&>div:last-child]:pb-0 [&_dt]:text-fibre-2 [&_dd]:text-[15px]"
              facts={hero.stamp}
            />
          </Reveal>
        ) : null}
      </div>
      {hero.strip?.length ? (
        <div className="mill-strip relative mt-14">
          {hero.strip.map((item) => (
            <div key={item.id ?? item.title}>
              <strong className="block font-sans text-[15px] font-bold">{item.title}</strong>
              <span className="text-sm text-mill-ink/70">{item.description}</span>
            </div>
          ))}
        </div>
      ) : null}
    </Wrap>
  </section>
)

export const HomeMill: React.FC<{ mill: Home['mill']; millFacts: Company['millFacts'] }> = ({
  mill,
  millFacts,
}) => (
  <section
    className="border-y border-border bg-paper-2 py-[78px]"
    id="mill"
    style={{ scrollMarginTop: '60px' }}
  >
    <Wrap>
      <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
        <Reveal>
          <p className="mill-label">{mill.eyebrow}</p>
          <h2 className="mt-2.5 text-[clamp(27px,3.6vw,38px)] font-bold">{mill.heading}</h2>
          <div className="mt-4.5 space-y-4 text-ink-2">
            {mill.paragraphs?.map((paragraph, index) => (
              <p key={paragraph.id ?? index}>{paragraph.text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          {mill.factsHeading ? <p className="mill-label mb-3">{mill.factsHeading}</p> : null}
          <FactSheet facts={millFacts ?? []} />
        </Reveal>
      </div>
    </Wrap>
  </section>
)

export const HomeProducts: React.FC<{
  products: Home['products']
  sackProducts: Product[]
  showcased: Product[]
}> = ({ products, sackProducts, showcased }) => {
  /*
   * The reference's chart is one table across both sack products, and it runs the twill
   * range before the plain-woven one — the reverse of the catalogue order the cards use,
   * where hessian comes first. Variants are stored per product; the chart recombines them
   * in the order the reference prints them.
   */
  const sackVariants = sackProducts
    .slice()
    .reverse()
    .flatMap((product) => product.variants ?? [])

  return (
    <section className="py-[78px]" id="products" style={{ scrollMarginTop: '60px' }}>
      <Wrap>
        <SectionHead eyebrow={products.eyebrow} heading={products.heading} lede={products.lede} />
        <div className="grid gap-[22px] [grid-template-columns:repeat(auto-fit,minmax(310px,1fr))]">
          {showcased.map((product, index) => (
            <Reveal delay={Math.min(index, 3) * 0.05} key={product.id}>
              <ProductCard index={index + 1} product={product} />
            </Reveal>
          ))}
        </div>
        {sackVariants.length > 0 ? (
          <>
            <h3 className="mt-[52px] mb-4 font-sans text-xl font-bold">{products.chartHeading}</h3>
            <VariantTable firstColumnLabel="Sack" variants={sackVariants} />
          </>
        ) : null}
        <p className="mt-[26px] border-l-[3px] border-fibre bg-card px-[18px] py-4 text-[15.5px] text-ink-2">
          <strong className="font-sans">{products.noteLead}</strong> {products.note}
        </p>
      </Wrap>
    </section>
  )
}

export const HomeYarn: React.FC<{ yarn: Home['yarn']; yarnProduct?: Product }> = ({
  yarn,
  yarnProduct,
}) => (
  <section
    className="border-y border-border bg-paper-2 py-[78px]"
    id="yarn"
    style={{ scrollMarginTop: '60px' }}
  >
    <Wrap>
      <SectionHead eyebrow={yarn.eyebrow} heading={yarn.heading} lede={yarn.lede} />
      <VariantTable firstColumnLabel="Quality" variants={yarnProduct?.variants ?? []} />
      <p className="mt-[26px] border-l-[3px] border-fibre bg-card px-[18px] py-4 text-[15.5px] text-ink-2">
        {yarn.note}
      </p>
    </Wrap>
  </section>
)

export const HomeProcess: React.FC<{ process: Home['process'] }> = ({ process }) => (
  <section className="py-[78px]">
    <Wrap>
      <SectionHead eyebrow={process.eyebrow} heading={process.heading} lede={process.lede} />
      <div className="mill-steps">
        {process.steps?.map((step) => (
          <div className="bg-background px-5 pt-[22px] pb-6" key={step.id ?? step.title}>
            <b className="mb-2.5 block font-[family-name:var(--font-condensed)] text-xs font-bold tracking-[0.18em] text-fibre uppercase">
              {step.stage}
            </b>
            <h4 className="text-[17px] font-bold">{step.title}</h4>
            <p className="mt-1.5 text-[15px] leading-normal text-ink-2">{step.description}</p>
          </div>
        ))}
      </div>
    </Wrap>
  </section>
)

export const HomeMarkets: React.FC<{ markets: Home['markets'] }> = ({ markets }) => (
  <section className="border-t border-border py-[78px]">
    <Wrap>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-[52px]">
        <Reveal>
          <p className="mill-label">{markets.eyebrow}</p>
          <h2 className="mt-2.5 text-[clamp(27px,3.6vw,38px)] font-bold">{markets.heading}</h2>
          <div className="mt-4 space-y-3.5 text-ink-2">
            {markets.paragraphs?.map((paragraph, index) => (
              <p key={paragraph.id ?? index}>{paragraph.text}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mill-label mb-3">{markets.listHeading}</p>
          <ul className="flex flex-wrap gap-2">
            {markets.countries?.map((country, index) => (
              <li
                className="border border-border bg-card px-3.5 py-2 font-sans text-sm font-semibold"
                key={country.id ?? index}
              >
                {country.text}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Wrap>
  </section>
)

export const HomeContact: React.FC<{ company: Company; contact: Home['contact'] }> = ({
  company,
  contact,
}) => {
  const office = company.address
  const factory = company.factoryAddress

  return (
    <section
      className="relative overflow-hidden border-t-[3px] border-fibre bg-mill py-[78px] text-mill-ink"
      id="contact"
      style={{ scrollMarginTop: '60px' }}
    >
      <WeaveCanvas className="opacity-40" />
      <Wrap className="relative">
        <p className="mill-label text-fibre-2">{contact.eyebrow}</p>
        <h2 className="mt-2.5 text-[clamp(28px,4vw,42px)] font-extrabold tracking-[-0.02em]">
          {contact.heading}
        </h2>
        <div className="mt-[34px] grid items-start gap-9 lg:grid-cols-2 lg:gap-[52px]">
          <div>
            {contact.channels?.map((channel) => (
              <div className="mt-[22px] first:mt-0" key={channel.id ?? channel.label}>
                <a
                  className="font-sans text-[19px] font-bold text-fibre-2 underline-offset-4 hover:underline"
                  href={channel.url}
                  rel="noreferrer"
                  target={channel.url.startsWith('http') ? '_blank' : undefined}
                >
                  {channel.label}
                </a>
                <p className="mt-1 text-[15px] text-mill-ink/75">{channel.description}</p>
              </div>
            ))}
            <div className="mt-[26px]">
              <Action action={contact.primaryAction} className="h-auto px-5 py-3" variant="mill">
                <WhatsAppIcon />
              </Action>
            </div>
            <div className="mt-[26px] grid gap-[22px] sm:grid-cols-2">
              <div>
                <h4 className="font-[family-name:var(--font-condensed)] text-[11px] font-semibold tracking-[0.16em] text-fibre-2 uppercase">
                  {contact.officeHeading}
                </h4>
                <address className="mt-1.5 text-[15px] leading-snug text-mill-ink/85 not-italic">
                  {[office.line1, office.line2, `${office.locality} ${office.postalCode}`]
                    .filter(Boolean)
                    .join(', ')}
                </address>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-condensed)] text-[11px] font-semibold tracking-[0.16em] text-fibre-2 uppercase">
                  {contact.factoryHeading}
                </h4>
                <address className="mt-1.5 text-[15px] leading-snug text-mill-ink/85 not-italic">
                  {[factory?.line1, factory?.line2, factory?.locality].filter(Boolean).join(', ')}
                </address>
              </div>
            </div>
          </div>
          <div>
            <p className="mill-label text-fibre-2">{contact.checklistHeading}</p>
            <ul className="mt-3.5">
              {contact.checklist?.map((item, index) => (
                <li
                  className="border-b border-mill-ink/20 py-2.5 text-[15.5px]"
                  key={item.id ?? index}
                >
                  {item.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[15px] text-mill-ink/75">{contact.checklistFootnote}</p>
          </div>
        </div>
      </Wrap>
    </section>
  )
}
