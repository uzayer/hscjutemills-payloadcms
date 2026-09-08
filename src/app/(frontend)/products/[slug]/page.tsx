import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Action } from '@/components/site/Action'
import { Wrap } from '@/components/site/HomeSections'
import { MediaImage } from '@/components/site/MediaImage'
import { MillCta } from '@/components/site/MillCta'
import { ProductHeroSpecs, ProductSpecsSection } from '@/components/site/ProductSpecs'
import { WhatsAppIcon } from '@/components/site/WhatsAppIcon'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getProductBySlug, getPublishedProducts } from '@/utilities/products'
import { JsonLd, buildBreadcrumbListLd, buildProductLd } from '@/utilities/structuredData'

type Args = {
  params: Promise<{ slug: string }>
}

/** The first column of the variant table, by the kind of thing the variants are. */
const variantsLabelFor = (categoryTitle: null | string) => {
  if (categoryTitle === 'Sacks') return 'Sack'
  if (categoryTitle === 'Spinning') return 'Quality'
  return 'Variant'
}

export async function generateStaticParams() {
  const { docs: products } = await getPublishedProducts()
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode()
  const product = await getProductBySlug((await params).slug, draft)

  return product
    ? {
        alternates: { canonical: `/products/${product.slug}` },
        description: product.shortDescription,
        title: `${product.name} | Hazrat Shah Chandrapuri Jute Mills`,
      }
    : {}
}

export default async function ProductDetailPage({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const product = await getProductBySlug((await params).slug, draft)

  if (!product) notFound()

  const company = await getCachedGlobal('company')()
  const categoryTitle = typeof product.category === 'object' ? product.category.title : null
  const quoteUrl = `${company.whatsappUrl}?text=${encodeURIComponent(
    `Hello, I would like a quotation for ${product.name} `,
  )}`

  return (
    <main className="bg-background text-foreground">
      <JsonLd
        data={buildBreadcrumbListLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <JsonLd data={buildProductLd(product)} />

      <section className="border-b border-border py-[60px]">
        <Wrap>
          <div
            className={
              product.image
                ? 'grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]'
                : 'max-w-[62ch]'
            }
          >
            <div>
              <p className="mill-label">
                <Link className="hover:underline" href="/products">
                  Products
                </Link>
                {categoryTitle ? ` · ${categoryTitle}` : null}
              </p>
              <h1 className="mt-2.5 text-[clamp(32px,5vw,54px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-ink-2">{product.shortDescription}</p>

              <ProductHeroSpecs specificationGroups={product.specificationGroups} />

              {product.tags?.length ? (
                <ul className="mt-5 flex flex-wrap gap-[7px]">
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

              <div className="mt-7 flex flex-wrap gap-3">
                <Action
                  action={{ label: 'Request a quotation', url: quoteUrl }}
                  className="h-auto px-5 py-3"
                  variant="mill"
                >
                  <WhatsAppIcon />
                </Action>
                <Action
                  action={{
                    label: 'Email the sales desk',
                    url: `mailto:${company.email}?subject=${encodeURIComponent(`Inquiry: ${product.name}`)}`,
                  }}
                  className="h-auto px-5 py-3"
                  variant="millGhost"
                />
              </div>
            </div>

            {product.image ? (
              <div className="aspect-[4/3] overflow-hidden border border-border bg-muted">
                <MediaImage alt={product.name} loading="eager" media={product.image} />
              </div>
            ) : null}
          </div>
        </Wrap>
      </section>

      <section className="py-[78px]">
        <Wrap>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="mill-label">Product overview</p>
              <div className="mt-4 space-y-4 text-ink-2">
                {product.overview?.map((paragraph) => (
                  <p key={paragraph.id ?? paragraph.paragraph}>{paragraph.paragraph}</p>
                ))}
              </div>
            </div>
            {product.buyerChecklist?.length ? (
              <div className="border border-border bg-card p-6 shadow-[var(--mill-shadow)]">
                <p className="mill-label">Settle this before asking for a price</p>
                <ul className="mt-4">
                  {product.buyerChecklist.map((note) => (
                    <li
                      className="border-b border-border py-2.5 text-[15px] leading-6 text-ink-2 last:border-b-0"
                      key={note}
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {product.applications?.length ? (
              <div className="border border-border p-6">
                <h2 className="font-sans text-xl font-bold">What buyers use it for</h2>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-6 text-ink-2">
                  {product.applications.map((application) => (
                    <li key={application}>{application}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {product.customization?.length ? (
              <div className="border border-border p-6">
                <h2 className="font-sans text-xl font-bold">Made to order</h2>
                <ul className="mt-4 space-y-2.5 text-[15px] leading-6 text-ink-2">
                  {product.customization.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Wrap>
      </section>

      <ProductSpecsSection
        specificationGroups={product.specificationGroups}
        tradeTerms={company.tradeTerms}
        variants={product.variants}
        variantsLabel={variantsLabelFor(categoryTitle)}
      />

      <MillCta company={company} heading={`Need a price for ${product.name}?`} />
    </main>
  )
}
