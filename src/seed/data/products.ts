/**
 * The catalogue, transcribed from `reference/index.html`.
 *
 * Two of the reference's tables are modelled as Product Variants rather than as page
 * content, because that is what they are: the yarn grade table is seven rows sharing
 * the labels Usual counts / Character / Common end use, and the sack chart is eleven
 * rows sharing Size / Weight / Porter × shots / Capacity / Packing. Held as variants,
 * each row belongs to the product it describes, the chart on the home page is a query
 * rather than a copy, and the same rows render again on the product's own page.
 *
 * The sack chart in the reference is one table spanning two products. It is stored
 * split — nine B-Twill variants, two hessian — and recombined by the renderer, which
 * reads every product in the Sacks category in catalogue order.
 */

export type SeedSpecification = { highlight?: boolean; label: string; value: string }

export type SeedVariant = {
  description?: string
  name: string
  specifications: SeedSpecification[]
}

export type SeedProduct = {
  applications?: string[]
  order: number
  /** Set explicitly: auto-slugging "Jute yarn & twine" leaves a double dash. */
  slug: string
  buyerChecklist?: string[]
  category: string
  customization?: string[]
  name: string
  overview: string[]
  shortDescription: string
  specificationGroups: Array<{
    description?: string
    name: string
    specifications: SeedSpecification[]
  }>
  tags: string[]
  variants?: SeedVariant[]
}

export const productCategories = [
  {
    title: 'Spinning',
    description:
      'What comes off the spinning side first: yarn and twine spun on our own frames, to your count and ply.',
    order: 1,
  },
  {
    title: 'Carding',
    description: 'Carded fibre sold before it is spun, for felt, needle punch and blending plants.',
    order: 2,
  },
  {
    title: 'Cloth',
    description: 'Woven on the roll — plain hessian, and heavy sacking cloth in twill.',
    order: 3,
  },
  {
    title: 'Sacks',
    description: 'Cut, stitched, printed and baled from our own cloth, to your marking.',
    order: 4,
  },
]

/** Labels shared by every yarn grade, in the column order the reference table uses. */
const yarnGrade = (
  name: string,
  counts: string,
  character: string,
  endUse: string,
): SeedVariant => ({
  name,
  specifications: [
    { label: 'Usual counts', value: counts },
    { label: 'Character', value: character },
    { label: 'Common end use', value: endUse },
  ],
})

/** Labels shared by every sack in the specification chart, in column order. */
const sack = (
  name: string,
  size: string,
  weight: string,
  porterShots: string,
  capacity: string,
  packing: string,
): SeedVariant => ({
  name,
  specifications: [
    { label: 'Size', value: size },
    { label: 'Weight', value: weight },
    { label: 'Porter × shots', value: porterShots },
    { label: 'Capacity', value: capacity },
    { label: 'Packing', value: packing },
  ],
})

export const products: SeedProduct[] = [
  {
    name: 'Jute yarn & twine',
    slug: 'jute-yarn',
    order: 1,
    category: 'Spinning',
    shortDescription:
      'Single and multiple ply yarn spun on our own frames, from fine CRP and CRT grades down to heavy sacking counts. Food grade batching available on every quality. Full grade table below.',
    overview: [
      'Yarn is spun in the mill at Tiabunia rather than bought in, so the count, the batching oil and the finish are set by your specification and not by whatever a trader has on hand.',
      'The grade tells you the fibre quality and the count, measured in pounds per spindle, tells you how heavy the yarn is. We spin 6 to 48 lb across the CB and CR grades, so most buyers pick the grade first and then the count.',
      'Every quality is available in single and multiple ply, with food grade batching and your preferred winding. Yarn goes out in pallet packing or truss packing, whichever suits your handling at the other end.',
    ],
    tags: ['CB', 'CRM', 'CRX', 'CRP', 'CRT', 'Hessian qly', 'Sacking qly'],
    applications: [
      'Carpet backing and carpet yarn',
      'Fine weaving and decorative fabrics',
      'Rope and twine',
      'Hessian and sacking cloth',
    ],
    buyerChecklist: [
      'Grade and count, such as CB 8 lb single ply',
      'Single or multiple ply',
      'Food grade or standard batching',
      'Winding: cops, spools, reels or cheese',
      'Quantity per shipment, quoted per metric ton',
    ],
    customization: [
      'Food grade vegetable oil batching on any quality',
      'Winding and packing to your handling',
    ],
    specificationGroups: [
      {
        name: 'Yarn specification',
        specifications: [
          { label: 'Counts', value: '6 – 48 lb per spindle', highlight: true },
          { label: 'Ply', value: 'Single and multiple', highlight: true },
          { label: 'Winding', value: 'Cops, spools, reels, cheese', highlight: true },
          { label: 'Packing', value: 'Pallet or truss', highlight: true },
          { label: 'HS codes', value: '5307.10, 5307.20, 5607.10', highlight: true },
        ],
      },
    ],
    variants: [
      yarnGrade(
        'CRP',
        '6 – 48 lb',
        'Finest grade, clean and even',
        'Carpet backing, fine weaving, handicraft yarn',
      ),
      yarnGrade(
        'CRT',
        '6 – 48 lb',
        'Fine, strong, low fault',
        'Carpet yarn, decorative fabrics, twine',
      ),
      yarnGrade('CRX', '6 – 48 lb', 'Good strength, mid to fine', 'Carpet backing, fabric weaving'),
      yarnGrade(
        'CRM',
        '6 – 48 lb',
        'Regular quality, steady twist',
        'Weaving, twine, general industrial use',
      ),
      yarnGrade(
        'CB',
        '6 – 48 lb',
        'Standard grade, wide count range',
        'Rope, twine, backing, coarse weaving',
      ),
      yarnGrade('Hessian', '10 – 48 lb', 'Spun for plain woven cloth', 'Hessian and burlap fabric'),
      yarnGrade(
        'Sacking',
        '16 – 48 lb',
        'Heavy, high tenacity',
        'Sacking cloth, B-Twill and DW bags',
      ),
    ],
  },
  {
    name: 'Jute sliver',
    slug: 'jute-sliver',
    order: 2,
    category: 'Carding',
    shortDescription:
      'The continuous ribbon of carded fibre that comes off the carding and drawing frames, before it is spun. Bought by felt and needle punch plants, automotive interior suppliers and mills that blend jute with cotton or viscose.',
    overview: [
      'Sliver is the stage between raw fibre and yarn: jute that has been graded, softened, batched, carded and drawn into an even ribbon, ready to be spun or to be used as fibre in its own right.',
      'It is bought by felt and needle punch plants, automotive interior suppliers, and mills that blend jute with cotton or viscose. Because it never reaches our spinning frames, the weight is set to your grams per metre rather than to a yarn count.',
    ],
    tags: ['BTD', 'BTC', 'BTE', 'Jute felt', 'Automotive', 'Blending'],
    applications: [
      'Felt and needle punch production',
      'Automotive interior components',
      'Blending with cotton or viscose',
    ],
    buyerChecklist: [
      'Quality: BTD, BTC or BTE',
      'Grams per metre',
      'Vegetable oil or standard JBO batching',
      'Poly wrapped in hessian, or baled',
    ],
    customization: ['Cutting and caddies sliver on request'],
    specificationGroups: [
      {
        name: 'Sliver specification',
        specifications: [
          { label: 'Qualities', value: 'BTD, BTC, BTE', highlight: true },
          { label: 'Also', value: 'Cutting and caddies sliver', highlight: true },
          { label: 'Weight', value: 'To your grams per metre', highlight: true },
          { label: 'Batching', value: 'Vegetable oil or standard JBO', highlight: true },
          { label: 'Packing', value: 'Poly wrapped in hessian, or baled' },
          { label: 'HS code', value: '5303.90.00' },
        ],
      },
    ],
  },
  {
    name: 'Hessian cloth',
    slug: 'hessian-cloth',
    order: 3,
    category: 'Cloth',
    shortDescription:
      'Plain woven jute cloth on the roll, the same cloth our hessian sacks are cut from. Bag makers, nurseries, geotextile and erosion control, packaging, upholstery backing and event decor all buy it by the roll.',
    overview: [
      'Hessian — burlap, to buyers in North America — is jute woven plain, one warp over one weft, in the width and weight you ask for. It is the same cloth that goes on to our own cutting and sewing floor, sold by the roll to anyone who would rather make up their own.',
      'Bag makers, nurseries, geotextile and erosion control contractors, packaging converters, upholstery backing and event decor suppliers all buy it this way.',
    ],
    tags: ['Hessian', 'Burlap', 'Laminated', 'Bleached / dyed'],
    applications: [
      'Bag making',
      'Nursery and horticulture',
      'Geotextile and erosion control',
      'Packaging and upholstery backing',
      'Event and interior decor',
    ],
    buyerChecklist: [
      'Width in inches',
      'Weight in ounces per square yard',
      'Porter and shots per inch',
      'Roll length',
      'Any finish: laminated, bleached or dyed',
    ],
    customization: ['Lamination', 'Bleaching and dyeing', 'Roll length to order'],
    specificationGroups: [
      {
        name: 'Cloth specification',
        specifications: [
          { label: 'Width', value: '36 – 72 in', highlight: true },
          { label: 'Weight', value: '6 – 14 oz per sq yd', highlight: true },
          { label: 'Porter', value: '7.5 – 11', highlight: true },
          { label: 'Shots', value: '8 – 13 per inch', highlight: true },
          { label: 'Roll length', value: '100 yd standard' },
          { label: 'HS codes', value: '5310.10.00 / 5310.90.00' },
        ],
      },
    ],
  },
  {
    name: 'B-Twill / gunny cloth',
    slug: 'b-twill-cloth',
    order: 4,
    category: 'Cloth',
    shortDescription:
      'Heavy sacking cloth, woven double warp with a single weft so it takes weight and rough handling. Sold on the roll to bag makers and packers who cut and stitch their own sacks. Carries the traditional blue stripe unless you ask for plain.',
    overview: [
      'Sacking cloth is woven double warp against a single weft, so it takes weight and rough handling. It goes out on the roll to bag makers and packers who cut and stitch their own sacks.',
      'It carries the traditional blue stripe unless you ask for plain.',
    ],
    tags: ['B-Twill cloth', 'Binola cloth', 'A-Twill', 'DW cloth', 'Blue stripe'],
    applications: ['Sack and bag manufacture', 'Heavy-duty packing and covering'],
    buyerChecklist: [
      'Width in inches',
      'Weight in grams per square metre',
      'Porter × shots',
      'Twill or plain weave',
      'Blue stripe or plain',
    ],
    customization: ['Plain in place of the blue stripe', 'Twill or plain weave'],
    specificationGroups: [
      {
        name: 'Cloth specification',
        specifications: [
          { label: 'Width', value: '18 – 29 in (26.5 in usual)', highlight: true },
          { label: 'Weight', value: '300 – 600 g per sq m', highlight: true },
          { label: 'Porter × shots', value: '6×6, 6×7, 6×8', highlight: true },
          { label: 'Weave', value: 'Twill or plain, double warp', highlight: true },
          { label: 'Packing', value: '1000 yd per bale' },
          { label: 'HS codes', value: '5310.10.00 / 5310.90.00' },
        ],
      },
    ],
  },
  {
    name: 'Hessian sacks',
    slug: 'hessian-sacks',
    order: 5,
    category: 'Sacks',
    shortDescription:
      'Plain woven sacks for the soft commodity trade. Breathable, food safe and made to the sizes the coffee and cocoa markets work with. Herackle sewn with a selvedge mouth, printed with your estate or lot marking.',
    overview: [
      'Coffee and cocoa move in hessian because it breathes. Ours are cut from our own cloth, herackle sewn with a selvedge mouth, and printed with your estate or lot marking, in the sizes the coffee and cocoa markets work with.',
      'Both standard sizes are batched with vegetable oil rather than mineral jute batching oil, so nothing in the bag taints the crop.',
    ],
    tags: ['Coffee', 'Cocoa', 'Burlap sack', 'Food grade'],
    applications: ['Coffee', 'Cocoa', 'Nuts and dried produce'],
    buyerChecklist: [
      'Size and weight, or the origin standard you work to',
      'Capacity in kilos',
      'Estate or lot marking artwork',
      'Bale quantity',
    ],
    customization: ['Printed estate or lot marking', 'Mouth finish and stitching'],
    specificationGroups: [
      {
        name: 'Sack specification',
        specifications: [
          { label: 'Standard', value: '40 × 28 in, 464 g', highlight: true },
          { label: 'Coffee grade', value: '28 × 40 in, 465 – 560 g', highlight: true },
          { label: 'Porter × shots', value: '11 × 12', highlight: true },
          { label: 'Capacity', value: '60 / 69 kg coffee, 62.5 / 65 kg cocoa', highlight: true },
          { label: 'Packing', value: '1000 pcs per bale' },
          { label: 'HS code', value: '6305.10.00' },
        ],
      },
    ],
    variants: [
      sack('Hessian standard', '40 × 28 in', '464 g', '11 × 12', '50 – 60 kg', '1000 / bale'),
      sack('Hessian coffee', '28 × 40 in', '465 – 560 g', '11 × 12', '60 / 69 kg', '1000 / bale'),
    ],
  },
  {
    name: 'B-Twill / gunny sacks',
    slug: 'b-twill-sacks',
    order: 6,
    category: 'Sacks',
    shortDescription:
      'The workhorse of the trade. Twill woven sacking for grain, sugar, rice, cotton seed, flour, cement and animal feed. Standard or VOT (vegetable oil treated) for food grade cargo, plain or printed to your marking.',
    overview: [
      'Twill woven sacking for grain, sugar, rice, cotton seed, flour, cement and animal feed. Standard or VOT — vegetable oil treated — for food grade cargo, plain or printed to your marking.',
      'The chart below is the range we run most often. Size, weight, porter, shots, treatment, mouth finish, marking and packing are all made to your requirement.',
    ],
    tags: [
      'Std B-Twill',
      'VOT B-Twill',
      'A-Twill',
      'L-Twill',
      'Binola',
      'DW sack',
      'Cees',
      'Hydrocarbon free',
    ],
    applications: ['Grain and rice', 'Sugar and flour', 'Cotton seed', 'Cement', 'Animal feed'],
    buyerChecklist: [
      'Which sack from the chart, or your own size and weight',
      'Standard or VOT treatment',
      'Capacity in kilos',
      'Marking and printing requirement',
      'Bale quantity',
    ],
    customization: ['VOT treatment for food grade cargo', 'Printed marking', 'Cut sizes to order'],
    specificationGroups: [
      {
        name: 'Sack specification',
        specifications: [
          { label: 'Standard size', value: '44 × 26.5 in', highlight: true },
          { label: 'Weight', value: '1.43 – 2.62 lb', highlight: true },
          { label: 'Porter × shots', value: '6×7 to 8×9', highlight: true },
          { label: 'Capacity', value: '40 – 100 kg', highlight: true },
          { label: 'Packing', value: '300 pcs per bale' },
          { label: 'HS code', value: '6305.10.00' },
        ],
      },
    ],
    variants: [
      sack('Standard B-Twill', '44 × 26.5 in', '2.25 lb', '6 × 8', '100 kg', '300 / bale'),
      sack('VOT B-Twill', '44 × 26.5 in', '2.25 lb', '6 × 8', '100 kg', '300 / bale'),
      sack('A-Twill', '44 × 26.5 in', '2.62 lb', '8 × 9', '100 kg', '300 / bale'),
      sack('L-Twill', '44 × 26.5 in', '2.50 lb', '8 × 8', '100 kg', '300 / bale'),
      sack('Heavy Cees', '43 × 29 in', '2.50 lb', '8 × 9', '100 kg', '400 / bale'),
      sack('Light Cees', '43 × 29 in', '2.25 lb', '8 × 8', '100 kg', '400 / bale'),
      sack('Standard Binola', '44 × 26.5 in', '2.00 lb', '6 × 7', '80 – 90 kg', '300 / bale'),
      sack('Cut size Binola', '38 × 26.5 in', '1.74 lb', '6 × 7', '50 – 60 kg', '300 / bale'),
      sack('Rice sack Binola', '37 × 22.5 in', '1.43 lb', '6 × 7', '40 – 50 kg', '550 / bale'),
    ],
  },
]
