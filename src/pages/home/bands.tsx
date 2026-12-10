import { BrandValues } from '../../components/BrandValues'
import { PackLineup } from '../../components/catalogue'
import { SmartLink } from '../../components/routing'
import { SignatureWave } from '../../components/SignatureWave'
import { HERO_DISH, LOGO, LOGO_SIZE, ROUTES, TAGLINE } from '../../content/site'
import { IPO_GLANCE } from '../investors/data'
import { Tabs, type TabItem } from '../investors/Tabs'
import { lineupPacks } from '../products/catalogue'
import { BULK_CATEGORY } from '../products/data'
import { BulkPacks } from '../products/parts'
import { KITCHEN_BACKDROP, RANGE_GROUPS, type RangeGroup } from './data'

/** Only the settled figures of the offering; the price and listing date stay on the IR pages until they are set. */
const LISTING_FIGURES = IPO_GLANCE.filter((figure) => !figure.isPlaceholder)

/*
 * Sections 2, 3 and 5 of the home page; 4, the cooking videos, is CookingVideos.tsx. Each follows the
 * guideline's layout structure: a headline, the supporting message in spaced capitals between gold rules,
 * then one big food or packaging image. The social post and the range pages are the guideline's brand
 * applications built as live sections, not pictures of them. Styles are in styles/bands.css and
 * components/brand.css.
 */

/** The guideline's lockup: the logo over the "mudah dan sedap!" lettering. */
function Lockup({ className }: { className: string }) {
  return (
    <div className={className}>
      <img src={LOGO.src} alt={LOGO.alt} width={LOGO_SIZE.width} height={LOGO_SIZE.height} loading="lazy" />
      <img src={TAGLINE.src} alt={TAGLINE.alt} lang="ms" width={555} height={105} loading="lazy" />
    </div>
  )
}

/**
 * 02 About us, on Bestari Green like the guideline's back cover: the headline, the supporting message, the
 * three circled values, and the guideline's social post built as a card (the lockup, "Masak lebih mudah,
 * lebih sedap" and the dish on the kitchen table, closed by the Signature Wave).
 */
export function IntroBand() {
  return (
    <section className="band band--brand gold-edge" id="about" aria-labelledby="intro-title">
      <div className="wrap">
        <h2 id="intro-title">Mudah &amp; sedap since 2004.</h2>
        <p className="support">Halal food premixes, made in Malaysia</p>
        <BrandValues className="values--on-green" />
        <div className="masak">
          <img className="masak__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} loading="lazy" />
          <div className="masak__copy">
            <Lockup className="masak__lockup" />
            <p className="masak__title" lang="ms">
              Masak <br />
              lebih mudah, <br />
              lebih sedap
            </p>
          </div>
          <img className="masak__dish" src={HERO_DISH.src} alt={HERO_DISH.alt} width={536} height={270} loading="lazy" />
          <SignatureWave className="wave--card" />
        </div>
        <SmartLink className="btn btn-saffron" href={ROUTES.about}>
          Our story <span className="arr" aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </section>
  )
}

/** One category: its Malay name, its packs standing in a row with their names and sizes, and the way to all of it. */
function RangePanel({ group }: { group: RangeGroup }) {
  return (
    <div className="range-group">
      <p className="range-group__ms" lang="ms">
        {group.labelMs}
      </p>
      <PackLineup
        packs={group.packs.flatMap((pack) => lineupPacks(pack.slug, [{ id: pack.packId, name: pack.name, size: pack.size }]))}
        height="min(270px, calc(100cqw / var(--lineup-n)))"
      />
      <SmartLink className="btn btn-brand" href={group.href}>
        See all {group.label.toLowerCase()} <span className="arr" aria-hidden="true">→</span>
      </SmartLink>
    </div>
  )
}

const PRODUCT_TABS: readonly TabItem<RangeGroup['id'] | typeof BULK_CATEGORY.id>[] = [
  ...RANGE_GROUPS.map((group) => ({ id: group.id, label: group.label, content: <RangePanel group={group} /> })),
  { ...BULK_CATEGORY, content: <BulkPacks /> },
]

/**
 * 03 Our Products: the whole range in one section, a tab per category plus the brown bulk packs, over the
 * guideline's kitchen table, whose front edge is closed by a gold line.
 */
export function OurProducts() {
  return (
    <section className="band band--light band--kitchen gold-edge" id="products" aria-labelledby="our-products-title">
      <img className="band__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} loading="lazy" />
      <div className="wrap wrap--wide">
        <h2 id="our-products-title">Our Products</h2>
        <p className="support">From batter to seasoning</p>
        <Tabs idPrefix="range" labelledBy="our-products-title" tabs={PRODUCT_TABS} />
      </div>
    </section>
  )
}

/**
 * 05 Listing (Bestari Green): the headline, the supporting message, the settled figures of the offering and one way
 * into Investor Relations. Each value fits on one line, with any "Up to" on a small line above it, so the values
 * share a baseline and the labels line up under them.
 */
export function ListingBand() {
  return (
    <section className="band band--deep gold-edge" id="listing" aria-labelledby="listing-title">
      <div className="wrap">
        <h2 id="listing-title">Bestari Food Berhad is preparing for listing.</h2>
        <p className="support">Proposed listing on the Main Market of Bursa Malaysia</p>
        <dl className="figures">
          {LISTING_FIGURES.map((figure) => (
            <div key={figure.label}>
              <dt>{figure.label}</dt>
              <dd>
                <small>{figure.qualifier}</small> <span>{figure.value}</span>
              </dd>
            </div>
          ))}
        </dl>
        <SmartLink className="btn btn-saffron" href={ROUTES.investors}>
          Go to Investor Relations <span className="arr" aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </section>
  )
}
