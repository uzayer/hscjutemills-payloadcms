import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import RichText from '@/components/RichText'
import { Wrap } from '@/components/site/HomeSections'
import { getSitePage } from '@/utilities/sitePages'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getSitePage('privacy')

  return page
    ? {
        alternates: { canonical: '/privacy' },
        description: page.description,
        title: page.title,
      }
    : {}
}

export default async function PrivacyPage() {
  const page = await getSitePage('privacy')

  // Neither legal page is seeded: the mill's own reference carries none, and nobody
  // should invent one. The route stays wired so it works the day the page is written.
  if (!page?.legal) notFound()

  const legal = page.legal

  return (
    <main className="bg-background text-foreground">
      <Wrap className="max-w-[760px] py-16 md:py-20">
        <p className="mill-label">Privacy policy</p>
        <h1 className="mt-2.5 text-[clamp(32px,5vw,48px)] font-extrabold tracking-[-0.025em]">
          {page.title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated:{' '}
          {new Date(legal.updated).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </p>

        <RichText className="mt-10" data={legal.content} enableGutter={false} />
      </Wrap>
    </main>
  )
}
