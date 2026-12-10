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
  body: string
  /** Omitted for the dashed "future" card. */
  background?: string
  image?: string
  tag?: string
  isFuture?: boolean
}

export const HISTORY_CARDS: readonly HistoryCard[] = [
  {
    id: 'founded',
    label: '2004',
    title: 'Once upon a coating mix…',
    body: 'The Bestari brand is established with its Crispy Fried Chicken Coating Mix, our multipurpose crispy frying flour mix.',
    background: '#E89A1C',
    image: 'p-flour-original-1kg.png',
  },
  {
    id: 'grow',
    label: 'Grow',
    title: 'From one mix to a full pantry',
    body: 'Curry premixes, salted egg, tempura, chicken stock, batters, desserts and pantry staples join the family.',
    background: 'var(--brand)',
    image: 'p-curry-meat.png',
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
    title: 'Category leader',
    body: 'Our coating mix leads its category in Malaysia, and is a favourite with homes and the HORECA industry.',
    background: 'var(--brand-deep)',
    image: 'p-chickenstock-1kg.png',
  },
  {
    id: 'bursa',
    label: '2026',
    title: 'Preparing for listing',
    body: 'In October 2026, Bestari received approval from the Securities Commission Malaysia for its proposed listing on the Main Market of Bursa Malaysia.',
    background: 'var(--ink)',
    tag: 'Milestone',
  },
  {
    id: 'next',
    label: 'Next',
    title: 'And the story continues…',
    body: 'A new production facility in Banting, ingredient processing, and new flavours to make more meals mudah dan sedap.',
    isFuture: true,
  },
]

export const TRIO_WORDS: readonly string[] = ['Mudah.', 'Sedap.', 'Bersama.']

export interface LabelledText {
  label: string
  text: string
}

export const TRIO_ROWS: readonly LabelledText[] = [
  { label: 'Mudah', text: 'Quick, simple methods for tasty food with minimal effort.' },
  { label: 'Sedap', text: 'Passionate recipes that deliver the essence of a great meal.' },
  { label: 'Bersama', text: 'Food that helps people spend time together. Let’s makan!' },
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
    body: 'Seasoned flour, seasoning and food base premixes, blended in precise proportions. Sold in retail packs and larger commercial packs.',
    background: 'var(--brand)',
    images: ['p-flour-mala-520g.png'],
  },
  {
    id: 'ingredients',
    number: '02',
    title: 'Food ingredients',
    body: 'Supply of food ingredients such as starches, spices, Himalayan rock salt and flavour enhancers.',
    background: '#C8861A',
    // The ingredients the copy names, until Bestari sends a food ingredients photo.
    images: ['p-starch.png', 'p-salt.png', 'p-msg.png'],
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
  { value: '~10 acres', label: 'planned new site, Banting' },
  { value: '2', label: 'channels: retail & commercial' },
  { value: '100%', label: 'products JAKIM Halal' },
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
