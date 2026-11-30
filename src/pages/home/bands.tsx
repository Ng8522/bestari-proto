import { BrandValues } from '../../components/BrandValues'
import { PackLineup } from '../../components/catalogue'
import { SmartLink } from '../../components/routing'
import { SignatureWave } from '../../components/SignatureWave'
import { HERO_DISH, LOGO, LOGO_SIZE, PRODUCT_VALUES, ROUTES, TAGLINE } from '../../content/site'
import { IPO_GLANCE } from '../investors/data'
import { lineupPacks, productPath } from '../products/catalogue'
import { FEATURE_SPREAD, KITCHEN_BACKDROP, RANGE_GROUPS } from './data'

/** Only the settled IPO figures; the price and listing date stay on the IR pages until they are set. */
const IPO_FIGURES = IPO_GLANCE.filter((figure) => !figure.isPlaceholder)

/*
 * Sections 2 to 5 of the home page. Each follows the guideline's layout structure: a headline, the
 * supporting message in spaced capitals between gold rules, then one big food or packaging image. The
 * catalogue spread, the social post and the range pages are the guideline's brand applications built as
 * live sections, not pictures of them. Styles are in styles/bands.css and components/brand.css.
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

/**
 * 03 The guideline's catalogue spread, "Fried Coating Range", built as a section: on the left page the
 * lockup, title, text, values and the dish on the kitchen table; on the right page the Multipurpose Crispy
 * Frying Flour Mix in five flavours and its box packs, each with its name and size.
 */
export function FeatureSpread() {
  const spread = FEATURE_SPREAD
  return (
    <section className="band band--white band--spread" id="catalogue" aria-labelledby="spread-title">
      <div className="wrap wrap--wide">
        <div className="spread">
          <div className="spread__page spread__page--left">
            <img className="spread__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} loading="lazy" />
            <Lockup className="spread__lockup" />
            <p className="spread__kicker">{spread.kicker}</p>
            <h2 id="spread-title">{spread.title}</h2>
            <p className="spread__caps">{spread.caps}</p>
            <p className="spread__text">{spread.text}</p>
            <BrandValues items={PRODUCT_VALUES} />
            <img className="spread__dish" src={HERO_DISH.src} alt={HERO_DISH.alt} width={536} height={270} loading="lazy" />
          </div>
          <div className="spread__page spread__page--right">
            <p className="spread__product-kicker">{spread.productKicker}</p>
            <h3>Multipurpose Crispy Frying Flour Mix</h3>
            <p className="spread__lead">{spread.productLead}</p>
            <p className="spread__badge" aria-hidden="true">
              {spread.badge.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <PackLineup packs={lineupPacks(spread.productSlug, spread.packs)} height="min(290px, 29cqw)" />
            <h4>Also available in box pack</h4>
            <PackLineup packs={lineupPacks(spread.productSlug, spread.boxPacks)} height="min(200px, 26cqw)" />
            <SmartLink className="btn btn-brand" href={productPath(spread.productSlug)}>
              See every pack <span className="arr" aria-hidden="true">→</span>
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * 04 Our Product Range, laid out like the guideline's range pages: "Our Product Range —— Kitchen
 * Essentials" over the kitchen table, then each range with its Malay name and its packs standing in a row,
 * their names under them and their sizes in green pills, two ranges to a row. The Signature Wave after it
 * runs over the table.
 */
export function ProductRanges() {
  return (
    <section className="band band--light band--kitchen" id="products" aria-labelledby="ranges-title">
      <img className="band__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} loading="lazy" />
      <div className="wrap wrap--wide">
        <h2 id="ranges-title" className="range-title">
          <span>Our Product Range</span>
          <span className="range-title__rule" aria-hidden="true" />
          <span className="visually-hidden">: </span>
          <span>Kitchen Essentials</span>
        </h2>
        <p className="support">From batter to seasoning</p>
        <div className="range-groups">
          {RANGE_GROUPS.map((group) => (
            <section key={group.id} className="range-group" aria-labelledby={`range-${group.id}`}>
              <h3 id={`range-${group.id}`}>{group.label}</h3>
              <p className="range-group__ms" lang="ms">
                {group.labelMs}
              </p>
              <PackLineup
                packs={group.packs.flatMap((pack) => lineupPacks(pack.slug, [{ id: pack.packId, name: pack.name, size: pack.size }]))}
                height="min(200px, calc(115cqw / var(--lineup-n)))"
              />
              <SmartLink className="range-group__go" href={group.href}>
                See all {group.label} <span aria-hidden="true">→</span>
              </SmartLink>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}

/** 05 Going public (Bestari Green): the IPO headline, the supporting message, its settled figures and one way into Investor Relations. */
export function IpoBand() {
  return (
    <section className="band band--deep gold-edge" id="ipo" aria-labelledby="ipo-title">
      <div className="wrap">
        <h2 id="ipo-title">Bestari Food Berhad is going public.</h2>
        <p className="support">Main Market of Bursa Malaysia · SC approved 23 Oct 2026</p>
        <dl className="figures">
          {IPO_FIGURES.map((figure) => (
            <div key={figure.label}>
              <dt>{figure.label}</dt>
              <dd>{figure.value}</dd>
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
