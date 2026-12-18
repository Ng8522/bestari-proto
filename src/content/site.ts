/**
 * Site-wide content from the design handoff (design_handoff_bestari_website/README.md, theme.css, site.js).
 * Page-specific data lives in each page folder.
 */
import type { DistributorGroup } from './catalogue'
import { ENQUIRY_FORM_ID, IR_BASE, IR_NAV, irPath, sectionHref } from './ir-nav'

export interface LinkItem {
  label: string
  href: string
}

export interface ImageAsset {
  src: string
  alt: string
}

/** Images from the handoff live in public/assets; BASE_URL keeps them working under the GitHub Pages subpath. */
export function asset(file: string): string {
  return `${import.meta.env.BASE_URL}assets/${file}`
}

export const ROUTES = {
  home: '/',
  about: '/about-us',
  products: '/products',
  /** The address bestarifood.com already uses, so links shared from it keep working. */
  cookingVideos: '/cookingvideos',
  investors: IR_BASE,
  shop: '/shop',
  distributors: '/distributors',
  halalPolicy: '/halal-policy',
  /** Old URLs for the distributors page, kept so shared links still land on it. */
  legacyWhereToBuy: '/where-to-buy',
  legacyOnsiteOutlets: '/onsite-outlets',
  /** For B2B and investor readers, so it is not in the public menus (Halal Policy is); it opens from its own link. */
  sustainability: '/sustainability',
} as const

/** The distributors page opened on one group's tab. */
export function distributorPath(group: DistributorGroup['id']): string {
  return `${ROUTES.distributors}#tab-${group}`
}

/** The guideline's logo, with its chef mascot on a transparent ground (289 × 147). */
export const LOGO: ImageAsset = { src: asset('brand/logo-chef.png'), alt: 'Bestari Food Berhad' }
export const LOGO_SIZE = { width: 289, height: 147 } as const

/** The guideline's own "mudah dan sedap!" lettering, lifted from the PDF and coloured Bestari Green (555 × 105). */
export const TAGLINE: ImageAsset = { src: asset('brand/tagline-green.png'), alt: 'mudah dan sedap!' }

/**
 * The guideline's soft-focus kitchen: a wooden table in warm daylight. The guideline only holds a ~345px
 * thumbnail, so this is a Real-ESRGAN x4plus upscale of it (1920 × 1080): the table, tray and edges are
 * crisp; the wall and plant are out of focus in the original shot.
 */
export const KITCHEN_BACKDROP: ImageAsset = { src: asset('brand/kitchen-backdrop.jpg'), alt: '' }

/**
 * The guideline's hero dish, cropped from its kitchen photo with the edges faded out (536 × 270), so it can
 * stand on any kitchen table with garlic and black pepper beside it.
 */
export const HERO_DISH: ImageAsset = {
  src: asset('brand/hero-dish.png'),
  alt: 'A plate of crispy fried chicken with broccoli and peppers, garlic and black pepper beside it',
}

export type BrandValueId = 'quality' | 'flavour' | 'kitchen'

export interface BrandValue {
  id: BrandValueId
  label: string
}

/** The three circled values on the guideline's catalogue cover. */
export const BRAND_VALUES: readonly BrandValue[] = [
  { id: 'quality', label: 'Quality Ingredients' },
  { id: 'flavour', label: 'Delicious Flavours' },
  { id: 'kitchen', label: 'For Every Kitchen' },
]

export const COMPANY = {
  name: 'Bestari Food Berhad',
  addressLines: [
    'Lot 29119, Jalan Rajawali, Batu 9, Kampung Kebun Baru,',
    '42500 Telok Panglima Garang, Kuala Langat, Selangor',
  ],
  phone: { label: '+60 3-3122 5399', href: 'tel:+60331225399' } satisfies LinkItem,
  email: { label: 'enquiry@bestarifood.com', href: 'mailto:enquiry@bestarifood.com' } satisfies LinkItem,
}

/** A header link; `children` render as its dropdown (NavDropdown). */
export interface NavItem extends LinkItem {
  children?: readonly LinkItem[]
}

/** The header's Investor Relations dropdown: one link per IR section (IR_NAV in ir-nav.ts). */
export const IR_MENU: readonly LinkItem[] = IR_NAV.map((section) => ({ label: section.label, href: sectionHref(section) }))

/** Inner-page header links (site.js). */
export const MAIN_NAV: NavItem[] = [
  { label: 'Home', href: ROUTES.home },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Products', href: ROUTES.products },
  { label: 'Cooking Videos', href: ROUTES.cookingVideos },
  { label: 'Distributors', href: ROUTES.distributors },
  { label: 'Investor Relations', href: ROUTES.investors, children: IR_MENU },
  { label: 'Halal Policy', href: ROUTES.halalPolicy },
]

export const SHOP_CTA: LinkItem = { label: 'Shop online', href: ROUTES.shop }

export interface FooterColumn {
  title: string
  links: LinkItem[]
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Company',
    links: [
      { label: 'About us', href: ROUTES.about },
      { label: 'Our journey', href: `${ROUTES.about}#journey` },
      { label: 'Halal policy', href: ROUTES.halalPolicy },
      // The enquiry form on the IR contact page, rather than the visitor's email app.
      { label: 'Contact', href: `${irPath('contact')}#${ENQUIRY_FORM_ID}` },
    ],
  },
  {
    title: 'Investors',
    links: [
      { label: 'Listing Centre', href: irPath('listing-centre', 'overview') },
      { label: 'Financial info', href: irPath('financial-info', 'highlights') },
      { label: 'Board of directors', href: irPath('corporate-info', 'directors-profile') },
      { label: 'IR contact', href: irPath('contact') },
    ],
  },
  {
    title: 'Shop',
    links: [
      { label: 'Our products', href: ROUTES.products },
      { label: 'Cooking videos', href: ROUTES.cookingVideos },
      { label: 'Shop Today', href: ROUTES.shop },
      { label: 'Our distributors', href: ROUTES.distributors },
      { label: 'Bulk / F&B', href: `${ROUTES.shop}#trade` },
    ],
  },
]

/** The company name shown in bold above the footer address (COMPANY.name stays the legal name used on the IR pages). */
export const FOOTER_NAME = 'Bestari Food Malaysia'

export type SocialPlatform = 'facebook' | 'instagram' | 'youtube'

export interface SocialLink extends LinkItem {
  platform: SocialPlatform
}

/** Bestari's own channel: the one every video on the cooking videos page belongs to. */
export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@BestariFood'

/** Footer social icons. Facebook and Instagram are placeholder URLs: swap in the real page links when they are confirmed. */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { platform: 'youtube', label: 'YouTube', href: YOUTUBE_CHANNEL },
]

export const LEGAL = {
  copyright: '© 2026 Bestari Food Berhad. All rights reserved.',
  links: 'Privacy · Terms · PDPA',
}
