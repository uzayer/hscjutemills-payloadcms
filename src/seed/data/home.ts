import { SALES_EMAIL, WHATSAPP_URL } from './company'

/**
 * The Home Site Page, transcribed section for section from `reference/index.html`.
 * The product cards, the sack chart and the yarn grade table are not here — they are
 * read from the Products collection, so the copy below is only the wording around them.
 */

const QUOTE_URL = `${WHATSAPP_URL}?text=${encodeURIComponent('Hello, I would like a quotation for jute ')}`

export const homePage = {
  title: 'Hazrat Shah Chandrapuri Jute Mills',
  description:
    'Hazrat Shah Chandrapuri Jute Mills Ltd. Food grade jute yarn, jute sliver, hessian cloth, B-Twill and gunny cloth and sacks from Khulna, Bangladesh.',
  home: {
    hero: {
      eyebrow: 'Jute spinning & sacking mill · Est. Khulna',
      heading: 'Golden fibre,',
      headingEmphasis: 'milled for export.',
      subtext:
        'Food grade jute yarn and jute sacks from our own mill in Dumuria, Khulna. Shipped through Chittagong and Mongla to buyers across Asia, Africa, the Middle East and Europe.',
      primaryAction: { label: 'Chat on WhatsApp', url: WHATSAPP_URL },
      secondaryAction: {
        label: 'Email the sales desk',
        url: `mailto:${SALES_EMAIL}?subject=Jute%20inquiry`,
      },
      stamp: [
        { label: 'Mill', value: 'Tiabunia, Gutudia, Dumuria, Khulna' },
        { label: 'Daily production', value: '85 metric tons per day' },
        {
          label: 'Main lines',
          value: 'Food grade jute yarn · jute sliver · hessian · B-Twill and gunny cloth and sacks',
        },
        { label: 'HS codes', value: '5303.90 sliver · 5307 yarn · 5310 cloth · 6305.10 sacks' },
        { label: 'Loading ports', value: 'Chittagong · Mongla' },
      ],
      strip: [
        { title: '85 tons a day', description: 'Daily mill production' },
        { title: 'Own spinning', description: 'Yarn made in house, not traded' },
        { title: 'Food grade', description: 'Vegetable oil batched, hydrocarbon free' },
        { title: 'Made to spec', description: 'Size, weight, porter and shots to order' },
      ],
    },
    mill: {
      eyebrow: 'The mill',
      heading: 'A working jute mill in the heart of the jute belt',
      factsHeading: 'At a glance',
      paragraphs: [
        {
          text: "Khulna is where Bangladesh's jute belt meets the sea. Our factory sits at Tiabunia, Gutudia, in Dumuria upazila, close to the raw jute markets of the south west and close to Mongla port.",
        },
        {
          text: "Raw jute comes in from local growers and dealers. It is graded, softened, batched, spun into yarn, and woven into cloth and sacks under one roof. Because the spinning is ours, we control the count, the batching oil and the finish, and a buyer's specification does not have to travel through a chain of traders before it reaches the machine.",
        },
        {
          text: 'Most of our shipments go out as food grade yarn and food grade sacks. Both are batched with vegetable oil instead of mineral jute batching oil, so the bags carry coffee, cocoa, sugar, grain, cotton seed and nuts without tainting them.',
        },
      ],
    },
    products: {
      eyebrow: 'Product range',
      heading: 'Yarn, cloth and sacks',
      lede: 'Six lines cover almost every order we ship. They follow the mill in order: what comes off the spinning side first, then the cloth woven from it, then the sacks cut from that cloth.',
      chartHeading: 'Sack specification chart',
      noteLead: 'About these numbers.',
      note: 'They are the specifications most export orders use, and every one of them is a starting point. Size, weight, porter, shots, treatment, mouth finish, marking and packing are made to your requirement. Send us your spec sheet or a sample and we quote against it.',
    },
    yarn: {
      eyebrow: 'Yarn grades',
      heading: 'Which quality suits your end use',
      lede: 'The grade tells you the fibre quality. The count, measured in pounds per spindle, tells you how heavy the yarn is. We spin 6 to 48 lb across the CB and CR grades, so most buyers pick the grade first and then the count.',
      note: 'Every quality is available in single and multiple ply, with food grade batching and your preferred winding. Yarn goes out in pallet packing or truss packing, whichever suits your handling at the other end. Tell us the grade, count, ply and quantity and we quote per metric ton.',
    },
    process: {
      eyebrow: 'From field to container',
      heading: 'What happens to your order at the mill',
      lede: 'Six stages, all on one site. This is the order the work actually runs in, and it is where you can check progress if a shipment is tight.',
      steps: [
        {
          stage: 'Stage 01',
          title: 'Grading',
          description:
            'Raw jute is bought from the southern markets and sorted by grade and cutting before it goes near a machine.',
        },
        {
          stage: 'Stage 02',
          title: 'Batching',
          description:
            'Fibre is softened and oiled. Vegetable oil for food grade orders, standard JBO where the buyer allows it.',
        },
        {
          stage: 'Stage 03',
          title: 'Spinning',
          description:
            'Carding, drawing and spinning to the agreed count and ply. This is where your specification is fixed.',
        },
        {
          stage: 'Stage 04',
          title: 'Weaving',
          description:
            'Yarn goes to the looms for hessian or sacking cloth at the porter and shots you asked for.',
        },
        {
          stage: 'Stage 05',
          title: 'Finishing',
          description: 'Cutting, hemming, sewing, printing your marking, then baling and weighing.',
        },
        {
          stage: 'Stage 06',
          title: 'Shipping',
          description:
            'Stuffing at Chittagong or Mongla, with documents prepared for your L/C or contract terms.',
        },
      ],
    },
    markets: {
      eyebrow: 'Where we ship',
      heading: 'Regular buyers on four continents',
      listHeading: 'Active markets',
      paragraphs: [
        {
          text: 'Our containers go out mainly to spinners, packers, commodity exporters and bag traders. Some markets take yarn, some take finished sacks, and a few take both. If your country is not on this list it only means we have not shipped there yet.',
        },
        {
          text: 'Ask us for references in your region. We are happy to put you in touch with a buyer who has taken the same product.',
        },
      ],
      countries: [
        'China',
        'Sudan',
        'Guinea',
        'Algeria',
        'Sierra Leone',
        'Senegal',
        'Ivory Coast',
        'Ghana',
        'Egypt',
        'Turkey',
        'UAE',
        'India',
        'Vietnam',
        'Indonesia',
        'Europe',
      ].map((text) => ({ text })),
    },
    contact: {
      eyebrow: 'Talk to the mill',
      heading: 'Send your specification. We reply the same working day.',
      channels: [
        {
          label: 'WhatsApp · +880 1410 876123',
          url: WHATSAPP_URL,
          description: 'Fastest way to reach the sales desk. Voice notes and photos welcome.',
        },
        {
          label: SALES_EMAIL,
          url: `mailto:${SALES_EMAIL}?subject=Jute%20inquiry`,
          description: 'For formal inquiries, spec sheets, contracts and L/C drafts.',
        },
      ],
      primaryAction: { label: 'Request a quotation', url: QUOTE_URL },
      checklistHeading: 'Put this in your first message',
      checklist: [
        'Product and grade, for example CB 8 lb single ply, or VOT B-Twill',
        'Quantity per shipment and per year',
        'Size, weight, porter and shots if you have a spec sheet',
        'Food grade or standard batching',
        'Marking and printing requirement',
        'Destination port and Incoterm',
        'Payment terms and target shipment date',
      ].map((text) => ({ text })),
      checklistFootnote:
        'Not sure of the spec? Send a photo of the bag or a sample of the yarn you are buying now and we will match it.',
      officeHeading: 'Office',
      factoryHeading: 'Factory',
    },
  },
}
