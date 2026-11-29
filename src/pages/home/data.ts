/**
 * Home page content. The page has five sections, each laid out like the Brand Identity Guideline's layout
 * structure: the brand hero, about us, the Fried Coating Range spread, Our Product Range and going public.
 */
import { IR_MENU, ROUTES, type NavItem } from '../../content/site'
import { PRODUCT_CATEGORIES, type ProductCategoryId } from '../products/data'

export { BRAND_VALUES, HERO_DISH, KITCHEN_BACKDROP, LOGO as HOME_LOGO, TAGLINE } from '../../content/site'

/** Centre links of the transparent home header. */
export const HEADER_LINKS: NavItem[] = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Products', href: ROUTES.products },
  { label: 'Investor Relations', href: ROUTES.investors, children: IR_MENU },
  { label: 'Sustainability', href: ROUTES.sustainability },
]

/** The header turns solid once the page has scrolled this share of the viewport height. */
export const HEADER_SOLID_RATIO = 0.85

/** Scrolling more than this many pixels gives the header a green backdrop, so the page never shows through the links. */
export const HEADER_SCRIM_OFFSET_PX = 8

// ---------- Catalogue spread: the guideline's "Fried Coating Range" pages, built as a section ----------

export interface SpreadPack {
  /** Pack id in the products data (crispy-frying-flour-mix). */
  id: string
  name: string
}

export const FEATURE_SPREAD = {
  productSlug: 'crispy-frying-flour-mix',
  kicker: 'Your Kitchen Solution',
  title: 'Fried Coating Range',
  caps: 'Crispy goodness made easy',
  text: 'Our fried coating range helps you create crispy, golden and delicious dishes effortlessly. Made with quality ingredients, it locks in flavour and gives you that perfect crunch, every time.',
  productKicker: 'Fried Coating Range',
  productLead: 'Makes fried chicken crispy, juicy and delicious with every bite.',
  /** The gold script badge on the catalogue page. */
  badge: ['Same', 'Great Taste', 'Since 2004'],
  /** In the catalogue's order. */
  packs: [
    { id: 'hot-spicy-1kg', name: 'Hot & Spicy' },
    { id: 'original-1kg', name: 'Original' },
    { id: 'garlic-1kg', name: 'Garlic' },
    { id: 'kaw-kaw-1kg', name: 'Kaw Kaw' },
    { id: 'mala-520g', name: 'Mala' },
  ],
  boxPacks: [
    { id: 'hot-spicy-150g', name: 'Hot & Spicy' },
    { id: 'original-150g', name: 'Original' },
    { id: 'tom-yum-150g', name: 'Tom Yum' },
    { id: 'black-pepper-150g', name: 'Black Pepper' },
  ],
} as const

// ---------- Our Product Range: the guideline's range pages, built as a section ----------

export interface RangePack {
  /** Product page slug and pack id in the products data. */
  slug: string
  packId: string
  /** Short name under the pack. */
  name: string
  /** A shorter size for the pill, where the pack's own is long. */
  size?: string
}

export interface RangeGroup {
  id: ProductCategoryId
  label: string
  /** Malay name under the group title, as the catalogue prints "Rempah 香料" under "Spices". */
  labelMs: string
  href: string
  packs: readonly RangePack[]
}

const RANGE_PACKS: Record<ProductCategoryId, { labelMs: string; packs: readonly RangePack[] }> = {
  frying: {
    labelMs: 'Tepung Goreng',
    packs: [
      { slug: 'crispy-frying-flour-mix', packId: 'original-1kg', name: 'Crispy Frying Flour' },
      { slug: 'banana-fritter-batter', packId: '1kg', name: 'Banana Fritter' },
      { slug: 'tempura', packId: '500g', name: 'Tempura Flour' },
      { slug: 'cucur', packId: 'prawn', name: 'Cucur Flour' },
    ],
  },
  seasoning: {
    labelMs: 'Perencah',
    packs: [
      { slug: 'chicken-stock', packId: '1kg', name: 'Chicken Stock' },
      { slug: 'golden-salted-egg', packId: '800g', name: 'Golden Salted Egg' },
      { slug: 'rasa-sedap', packId: '230g', name: 'Rasa Sedap' },
      { slug: 'instant-curry-premix', packId: 'chicken-meat', name: 'Curry Premix' },
    ],
  },
  dessert: {
    labelMs: 'Pencuci Mulut & Sampingan',
    packs: [
      { slug: 'custard', packId: 'original', name: 'Custard Powder' },
      { slug: 'instant-mashed-potatoes', packId: 'black-pepper-gravy', name: 'Mashed Potatoes', size: '110 g + 20 g gravy' },
    ],
  },
  pantry: {
    labelMs: 'Bahan Dapur',
    packs: [
      { slug: 'spices', packId: 'chilli-100g', name: 'Spices' },
      { slug: 'starches', packId: 'potato', name: 'Potato Starch' },
      { slug: 'himalayan-rock-salt', packId: 'crystal', name: 'Himalayan Rock Salt' },
    ],
  },
}

/** The products page's four categories, in its order and with its names. */
export const RANGE_GROUPS: readonly RangeGroup[] = PRODUCT_CATEGORIES.map((category) => ({
  id: category.id,
  label: category.label,
  labelMs: RANGE_PACKS[category.id].labelMs,
  href: ROUTES.products,
  packs: RANGE_PACKS[category.id].packs,
}))
