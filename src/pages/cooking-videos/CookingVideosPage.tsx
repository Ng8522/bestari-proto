import { useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { DishScene } from '../../components/catalogue'
import { useScrollReveal } from '../../components/motion'
import { PageHero } from '../../components/PageHero'
import { tabFromHash, useDocumentTitle } from '../../components/routing'
import { Tabs } from '../investors/Tabs'
import { BuyLinks } from '../products/parts'
import '../products/products.css' // The "where to buy" band (.prod__cta) is the products page's.
import { VIDEO_SERIES, type VideoSeriesId } from './data'
import { SeriesPanel } from './SeriesPanel'
import { SERIES_TAB_PREFIX, type VideoLanguage } from './videos'
import './cooking-videos.css'

const HERO_TITLE_ID = 'videos-hero-title'
const SERIES_TITLE_ID = 'videos-series-title'
const BUY_TITLE_ID = 'videos-buy-title'

const SERIES_IDS = VIDEO_SERIES.map((series) => series.id)

/** Cooking Videos: Bestari's YouTube recipes, a tab per series. */
export function CookingVideosPage() {
  useDocumentTitle('Cooking Videos')
  const rootRef = useRef<HTMLDivElement>(null)
  useScrollReveal(rootRef)
  // A link can open the page on one series (seriesPath).
  const { hash } = useLocation()
  const [activeId, setActiveId] = useState<VideoSeriesId>(() => tabFromHash(hash, SERIES_TAB_PREFIX, SERIES_IDS) ?? SERIES_IDS[0])
  // Kept here, so a visitor who picks Bahasa Melayu gets it in every series.
  const [language, setLanguage] = useState<VideoLanguage>('en')

  // Only the open tab has a player: leaving a tab stops its video.
  const tabs = VIDEO_SERIES.map((series) => ({
    id: series.id,
    label: series.label,
    content: series.id === activeId && <SeriesPanel series={series} language={language} onLanguageChange={setLanguage} />,
  }))

  return (
    <div className="cv" ref={rootRef}>
      <PageHero
        titleId={HERO_TITLE_ID}
        title="Cook along with Bestari."
        support="Cooking videos"
        image={
          <DishScene
            left={['p-tempura-500g.png', 'p-flour-original-1kg.png']}
            right={['p-saltedegg-800g.png', 'p-curry-meat.png']}
            label="A plate of crispy fried chicken on the kitchen table, with Bestari tempura flour, crispy frying flour, golden salted egg seasoning and instant curry premix beside it"
          />
        }
      />

      <section className="cv__series" aria-labelledby={SERIES_TITLE_ID}>
        <div className="wrap">
          <h2 id={SERIES_TITLE_ID} className="visually-hidden">
            Video series
          </h2>
          <Tabs idPrefix="videos" labelledBy={SERIES_TITLE_ID} tabs={tabs} activeId={activeId} onActiveChange={setActiveId} />
        </div>
      </section>

      <section className="wrap" aria-labelledby={BUY_TITLE_ID}>
        <div className="prod__cta reveal">
          <h2 id={BUY_TITLE_ID}>Ready to cook?</h2>
          <p>Order Bestari online, or contact the distributor for your area.</p>
          <BuyLinks />
        </div>
      </section>
    </div>
  )
}
