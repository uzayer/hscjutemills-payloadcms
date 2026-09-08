import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Hazrat Shah Chandrapuri Jute Mills Ltd. is a jute spinning and sacking mill in Khulna, Bangladesh, producing food grade jute yarn, jute sliver, hessian cloth, B-Twill and gunny cloth and sacks for export.',
  images: [
    {
      url: `${getServerSideURL()}/og.jpg`,
    },
  ],
  siteName: 'Hazrat Shah Chandrapuri Jute Mills',
  title: 'Hazrat Shah Chandrapuri Jute Mills',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}
