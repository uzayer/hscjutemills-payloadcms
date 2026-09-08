/**
 * Shared Site Content, transcribed from `reference/index.html` — the page the mill's
 * owner wrote, which is the canonical source for every figure and address here. Where
 * the reference renders the same fact twice in different words (the hero stamp against
 * the fact sheet), both wordings are kept: the stamp abbreviates deliberately.
 */

export const WHATSAPP_NUMBER = '8801410876123'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`
export const SALES_EMAIL = 'sales@hscjutemills.com'

export const company = {
  name: 'Hazrat Shah Chandrapuri Jute Mills Ltd.',
  summary:
    'A jute spinning and sacking mill in Dumuria, Khulna, producing food grade jute yarn, jute sliver, hessian cloth, and B-Twill and gunny cloth and sacks for export.',
  address: {
    line1: 'B 33-34, Chitraly Bazar',
    line2: 'North Zone, Housing Estate, Khalishpur',
    locality: 'Khulna',
    postalCode: '9000',
    countryCode: 'BD',
  },
  factoryAddress: {
    line1: 'Tiabunia, Gutudia',
    line2: 'Dumuria',
    locality: 'Khulna',
    countryCode: 'BD',
  },
  phone: '+880 1410 876123',
  phoneE164: `+${WHATSAPP_NUMBER}`,
  email: SALES_EMAIL,
  website: { label: 'hscjutemills.com', url: 'https://hscjutemills.com' },
  whatsappUrl: WHATSAPP_URL,
  socialLinks: [],
  tradeTerms: [
    { label: 'Incoterms', value: 'FOB, CFR, CIF' },
    { label: 'Payment', value: 'L/C at sight, or as agreed' },
    { label: 'Ports of loading', value: 'Chittagong, Mongla' },
    { label: 'Origin', value: 'Bangladesh' },
  ],
  millFacts: [
    { label: 'Company', value: 'Hazrat Shah Chandrapuri Jute Mills Ltd.' },
    { label: 'Production', value: '85 metric tons per day' },
    { label: 'Factory', value: 'Tiabunia, Gutudia, Dumuria, Khulna' },
    {
      label: 'Office',
      value: 'B 33-34, Chitraly Bazar, North Zone, Housing Estate, Khalishpur, Khulna 9000',
    },
    {
      label: 'Products',
      value:
        'Jute yarn, jute sliver, hessian cloth, B-Twill and gunny cloth, hessian sacks, B-Twill and gunny sacks',
    },
    { label: 'Batching', value: 'Vegetable oil (food grade) or standard JBO on request' },
    { label: 'Ports', value: 'Chittagong, Mongla' },
    { label: 'Terms', value: 'FOB, CFR, CIF · L/C at sight or as agreed' },
  ],
}

export const header = {
  navItems: [
    { label: 'The mill', url: '/#mill' },
    { label: 'Products', url: '/#products' },
    { label: 'Yarn', url: '/#yarn' },
  ],
  mobileGroups: [],
  ctaLabel: 'WhatsApp',
  ctaUrl: WHATSAPP_URL,
}

export const footer = {
  columns: [],
  tagline: 'Khulna, Bangladesh',
}
