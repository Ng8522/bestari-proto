/**
 * About Us content, copied verbatim from the handoff's "Bestari About.html".
 * Backgrounds are CSS colour values (tokens or the handoff's per-product hexes).
 */
import { ROUTES, type LinkItem } from '../../content/site'

export const HERO_LINES = { first: 'We are', second: 'Bestari.' } as const

export const HERO_CAPTIONS: readonly string[] = ['About us', 'Mudah dan sedap · Since 2004', 'Let’s makan together']

/** A run of the purpose statement. Highlighted runs are green. */
export interface PurposeSegment {
  text: string
  isHighlight?: boolean
}

export const PURPOSE_SEGMENTS: readonly PurposeSegment[] = [
  { text: 'Every great meal starts with incredible ingredients. Our ready-to-cook ' },
  { text: 'halal', isHighlight: true },
  { text: ' products make it easy for ' },
  { text: 'anyone to prepare a delicious meal', isHighlight: true },
  { text: ', giving families more time together.' },
]

export interface HistoryCard {
  id: string
  /** The big serif word or year at the top of the card. */
  label: string
  title: string
  body?: string
  background: string
  /** Packshots standing at the foot of the card, left to right. */
  images?: readonly string[]
  tag?: string
  /** A wider card, for a longer description, so its pack still has room at the foot. */
  isWide?: boolean
}

export const HISTORY_CARDS: readonly HistoryCard[] = [
  {
    id: 'founded',
    label: '2004',
    title: 'Once upon a coating mix…',
    body: 'The Bestari brand is established with its Crispy Fried Chicken Coating Mix, our multipurpose crispy frying flour mix.',
    background: '#E89A1C',
    images: ['p-flour-original-1kg.png'],
  },
  {
    id: 'grow',
    label: 'Grow',
    title: 'From one mix to a full pantry',
    body: 'Curry premixes, salted egg, tempura, chicken stock, batters, desserts and pantry staples join the family.',
    background: 'var(--brand)',
    // Goreng pisang, chicken stock and MSG; anchovy stock and fried rice powder join when their packshots arrive.
    images: ['p-banana-1kg.png', 'p-chickenstock-1kg.png', 'p-msg.png'],
  },
  {
    id: 'superbrands',
    label: '2020',
    title: 'Superbrands, Malaysia’s Choice',
    body: 'Our frying flour mix is recognised as a Superbrand by Malaysian consumers.',
    background: '#C8861A',
    tag: 'Award',
  },
  {
    id: 'today',
    label: 'Today',
    title: 'Wide availability, in Malaysia and internationally',
    body: 'Our products are available in more than 15,000 retail points in Malaysia. We also have presence in other countries like Brunei, Singapore, Cambodia, Australia, Saudi Arabia, and more!',
    background: 'var(--brand-deep)',
    // The fried chicken powder: the crispy frying flour mix.
    images: ['p-flour-original-1kg.png'],
    isWide: true,
  },
  {
    id: 'bursa',
    label: '2027',
    title: 'Coming soon…',
    background: 'var(--ink)',
    tag: 'Milestone',
  },
]

export const TRIO_WORDS: readonly string[] = ['Mudah.', 'Sedap.']

export interface LabelledText {
  label: string
  text: string
}

export const TRIO_ROWS: readonly LabelledText[] = [
  { label: 'Mudah', text: 'Quick, simple methods for tasty food with minimal effort.' },
  { label: 'Sedap', text: 'Passionate recipes that deliver the essence of a great meal.' },
]

export interface BusinessPanel {
  id: string
  number: string
  title: string
  body: string
  background: string
  /** Packshots revealed when the panel is active, left to right. */
  images?: readonly string[]
  /** Dashed photo placeholder shown instead of a packshot. */
  photoPlaceholder?: string
}

export const BUSINESS_PANELS: readonly BusinessPanel[] = [
  {
    id: 'premixes',
    number: '01',
    title: 'Food premixes',
    body: 'Various kinds of food premixes like batter mixes, seasoning mixes, single spices and cooking essentials.',
    background: 'var(--brand)',
    // A batter mix, a seasoning mix and a single spice, until Bestari sends its photos of the range.
    images: ['p-tempura-500g.png', 'p-saltedegg-800g.png', 'p-spices.png'],
  },
  {
    id: 'ingredients',
    number: '02',
    title: 'Food ingredients',
    body: 'Supply of bulk functional ingredients and premixed ingredients to food manufacturing factories.',
    background: '#C8861A',
    photoPlaceholder: '[ bulk ingredients photo ]',
  },
  {
    id: 'equipment',
    number: '03',
    title: 'Processing equipment',
    body: 'Supply of food processing and production equipment to food manufacturers.',
    background: 'var(--brand-deep)',
    photoPlaceholder: '[ processing equipment photo ]',
  },
  {
    id: 'maintenance',
    number: '04',
    title: 'Parts & maintenance',
    body: 'Sales of spare parts and maintenance services to keep our customers’ lines running.',
    background: 'var(--ink)',
    photoPlaceholder: '[ service team photo ]',
  },
]

export interface Stat {
  value: string
  label: string
}

export const HQ_STATS: readonly Stat[] = [
  { value: '67,465', label: 'sq ft built-up area' },
  { value: '~10 acres', label: 'planned new site' },
  { value: '2', label: 'channels: retail & commercial' },
  { value: '100%', label: 'of our products are certified Halal by JAKIM Malaysia' },
]

/** "You may also like" card: `label` is the card title. */
export interface AlsoLikeCard extends LinkItem {
  eyebrow: string
  background: string
}

export const ALSO_LIKE: readonly AlsoLikeCard[] = [
  {
    href: ROUTES.investors,
    eyebrow: 'Investor Relations',
    label: 'Listing, board & financials',
    background: 'var(--brand-deep)',
  },
  { href: ROUTES.shop, eyebrow: 'Shop Today', label: 'Shop our products', background: 'var(--brand)' },
]
