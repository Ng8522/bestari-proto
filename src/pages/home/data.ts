/**
 * Home page content. The page has five sections, each laid out like the Brand Identity Guideline's layout
 * structure: the brand hero, about us, Our Products, cooking videos and going public.
 */
import { IR_MENU, ROUTES, type NavItem } from '../../content/site'
import { VIDEO_SERIES, type CookingVideo } from '../cooking-videos/data'
import { categoryPath } from '../products/catalogue'
import { PRODUCT_CATEGORIES, type ProductCategoryId } from '../products/data'

export { BRAND_VALUES, HERO_DISH, KITCHEN_BACKDROP, LOGO as HOME_LOGO, TAGLINE } from '../../content/site'

/** Centre links of the transparent home header. */
export const HEADER_LINKS: NavItem[] = [
  { label: 'Home', href: '#top' },
  { label: 'About Us', href: ROUTES.about },
  { label: 'Products', href: ROUTES.products },
  { label: 'Cooking Videos', href: ROUTES.cookingVideos },
  { label: 'Distributors', href: ROUTES.distributors },
  { label: 'Investor Relations', href: ROUTES.investors, children: IR_MENU },
  { label: 'Halal Policy', href: ROUTES.halalPolicy },
]

/** The header turns solid once the page has scrolled this share of the viewport height. */
export const HEADER_SOLID_RATIO = 0.85

/** Scrolling more than this many pixels gives the header a green backdrop, so the page never shows through the links. */
export const HEADER_SCRIM_OFFSET_PX = 8

// ---------- Our Products: the guideline's range pages, built as a section with a tab per category ----------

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
  coating: {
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
    ],
  },
  instant: {
    labelMs: 'Pracampur Segera',
    packs: [
      { slug: 'instant-curry-premix', packId: 'chicken-meat', name: 'Curry Premix' },
      { slug: 'instant-mashed-potatoes', packId: 'black-pepper-gravy', name: 'Mashed Potatoes', size: '110 g + 20 g gravy' },
      { slug: 'custard', packId: 'original', name: 'Custard Powder' },
    ],
  },
  ingredients: {
    labelMs: 'Bahan Makanan',
    packs: [
      { slug: 'spices', packId: 'chilli-100g', name: 'Spices' },
      { slug: 'starches', packId: 'potato', name: 'Potato Starch' },
      { slug: 'himalayan-rock-salt', packId: 'crystal', name: 'Himalayan Rock Salt' },
      { slug: 'msg', packId: '1kg', name: 'Flavour Enhancer MSG' },
    ],
  },
}

/** The products page's four categories, in its order and with its names. */
export const RANGE_GROUPS: readonly RangeGroup[] = PRODUCT_CATEGORIES.map((category) => ({
  id: category.id,
  label: category.label,
  labelMs: RANGE_PACKS[category.id].labelMs,
  href: categoryPath(category.id),
  packs: RANGE_PACKS[category.id].packs,
}))

// ---------- Cooking videos ----------

export interface HomeVideo {
  seriesLabel: string
  video: CookingVideo
}

/** The first video of every series on the Cooking Videos page, so a new #ResipiBestari episode shows up here by itself. */
export const HOME_VIDEOS: readonly HomeVideo[] = VIDEO_SERIES.map((series) => ({ seriesLabel: series.label, video: series.videos[0] }))
