import { useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { useScrollReveal } from '../../components/motion'
import { DishScene } from '../../components/catalogue'
import { PageHero } from '../../components/PageHero'
import { tabFromHash, useDocumentTitle } from '../../components/routing'
import { Tabs, type TabItem } from '../investors/Tabs'
import { CATEGORY_TAB_PREFIX, linesInCategory } from './catalogue'
import { BULK_CATEGORY, PRODUCT_CATEGORIES, PRODUCT_LINES, type ProductCategoryId } from './data'
import { BulkPacks, BuyLinks, ProductGrid } from './parts'
import './products.css'

type RangeTab = 'all' | ProductCategoryId | typeof BULK_CATEGORY.id

const HERO_TITLE_ID = 'products-hero-title'
const RANGE_TITLE_ID = 'products-range-title'
const BUY_TITLE_ID = 'products-buy-title'

/** One tab per category between "All products" and the bulk packs, so the range stays one screen of cards instead of a long list. */
const RANGE_TABS: readonly TabItem<RangeTab>[] = [
  { id: 'all', label: 'All products', content: <ProductGrid lines={PRODUCT_LINES} /> },
  ...PRODUCT_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.label,
    content: <ProductGrid lines={linesInCategory(category.id)} />,
  })),
  { ...BULK_CATEGORY, content: <BulkPacks /> },
]

const RANGE_TAB_IDS = RANGE_TABS.map((tab) => tab.id)

/** Products: the whole Bestari range by category; each card opens the product's page with every pack's details. */
export function ProductsPage() {
  useDocumentTitle('Products')
  const rootRef = useRef<HTMLDivElement>(null)
  useScrollReveal(rootRef)
  // A link can open the page on one category (categoryPath).
  const { hash } = useLocation()
  const [activeTab, setActiveTab] = useState<RangeTab>(() => tabFromHash(hash, CATEGORY_TAB_PREFIX, RANGE_TAB_IDS) ?? 'all')

  return (
    <div className="prod" ref={rootRef}>
      <PageHero
        titleId={HERO_TITLE_ID}
        title="Mudah dan sedap, in every pack."
        support="Kitchen essentials, from batter to seasoning"
        image={
          <DishScene
            left={['p-flour-hot-1kg.png', 'p-flour-original-1kg.png']}
            right={['p-rasasedap-230g.png', 'p-chickenstock-1kg.png']}
            label="A plate of crispy fried chicken on the kitchen table, with Bestari crispy frying flour, Rasa Sedap seasoning and chicken stock beside it"
          />
        }
      />

      <section className="prod__range" aria-labelledby={RANGE_TITLE_ID}>
        <div className="wrap">
          <h2 id={RANGE_TITLE_ID} className="visually-hidden">
            Browse by category
          </h2>
          <Tabs idPrefix="products" labelledBy={RANGE_TITLE_ID} tabs={RANGE_TABS} activeId={activeTab} onActiveChange={setActiveTab} />
        </div>
      </section>

      <section className="wrap" aria-labelledby={BUY_TITLE_ID}>
        <div className="prod__cta reveal">
          <h2 id={BUY_TITLE_ID}>Where to buy</h2>
          <p>Order online, or contact the Bestari distributor for your area.</p>
          <BuyLinks />
        </div>
      </section>
    </div>
  )
}
