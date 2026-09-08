# HSC Jute Mills Content

The content model for Hazrat Shah Chandrapuri Jute Mills' B2B marketing site. It
distinguishes the mill's managed catalogue and marketing content from an online store.

## Language

**Site Administrator**:
The single trusted business owner who maintains published site content in the CMS.
_Avoid_: Editor, customer, user

**Product**:
A B2B jute offering with buyer-facing marketing copy, specifications, applications, and optional variants; it is not a purchasable catalogue item.
_Avoid_: SKU, listing, item

**Product Variant**:
A named, product-specific specification option shown as part of one Product. Every variant of a Product carries the same specification labels, so a set of them reads as a table — which is how the yarn grade table and the sack specification chart are stored.
_Avoid_: Product, SKU, inventory variant

**Site Page**:
A fixed-purpose marketing page with a predefined content structure, rather than an arbitrary page-builder composition.
_Avoid_: Block page, landing-page builder

**Shared Site Content**:
Business information or navigation displayed across multiple Site Pages, such as the header, footer, company details, or mill facts.
_Avoid_: Page content, global copy

**Mill Fact**:
One label/value row of the fact sheet beside The Mill — production, factory, office, batching, ports, terms. Held once on the Company global.
_Avoid_: Specification, trade term

**Mill Stamp**:
The shorter list in the hero that abbreviates the Mill Facts for a first glance. Deliberately written apart from them, because it condenses rather than repeats.
_Avoid_: Mill fact, hero specification

**Media Asset**:
An image or downloadable file managed in Payload and reusable by Products, Site Pages, or Posts. The site is designed to read without photography; a Product with no image falls back to a typographic card and hero.
_Avoid_: Static image, public asset

**Inquiry**:
A message a buyer sends the sales desk over WhatsApp or email. The site carries no contact form and stores no inquiry.
_Avoid_: Lead, form entry, submission

**Reference**:
`reference/index.html` — the single-page site the mill's owner wrote, and the canonical source for every figure, address and piece of wording the seed transcribes.
_Avoid_: Template, mockup

**Post**:
A dated business update presented in the site's blog. The collection is carried over and unused; the mill's reference has no blog.
_Avoid_: Site Page, product update
