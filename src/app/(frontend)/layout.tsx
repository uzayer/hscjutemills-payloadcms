import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { Archivo, Saira_Condensed, Source_Serif_4 } from 'next/font/google'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { buildOrganizationLd, JsonLd } from '@/utilities/structuredData'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

/** The three faces the mill's design uses: headings and UI, body prose, and small caps labels. */
const archivo = Archivo({
  axes: ['wdth'],
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-archivo',
})

const sourceSerif = Source_Serif_4({
  display: 'swap',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-source-serif',
})

const sairaCondensed = Saira_Condensed({
  display: 'swap',
  subsets: ['latin'],
  variable: '--font-saira-condensed',
  weight: ['500', '600', '700'],
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ isEnabled }, company, header] = await Promise.all([
    draftMode(),
    getCachedGlobal('company')(),
    getCachedGlobal('header')(),
  ])

  return (
    <html
      className={cn(
        archivo.variable,
        sourceSerif.variable,
        sairaCondensed.variable,
        GeistMono.variable,
      )}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="any" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link href="/icon-32.png" rel="icon" sizes="32x32" type="image/png" />
        <link href="/icon-16.png" rel="icon" sizes="16x16" type="image/png" />
        <link href="/apple-icon.png" rel="apple-touch-icon" />
        <link href="/manifest.json" rel="manifest" />
      </head>
      <body>
        <JsonLd data={buildOrganizationLd(company, header.logo)} />
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@hscjutemills',
  },
}
