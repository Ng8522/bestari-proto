import { SignatureWave } from '../../components/SignatureWave'
import { asset, KITCHEN_BACKDROP, LOGO, LOGO_SIZE, TAGLINE } from '../../content/site'
import { PERKS } from './data'

/** Two plates of fried chicken, cut out of the frying flour hero (860 × 480). */
const PLATES = asset('brand/fried-chicken-plates.png')
/** The packs behind the plates: Original (the golden plate) and Hot & Spicy (the red one), 1024 × 1024. */
const PACKS = [asset('p-flour-original-1kg.png'), asset('p-flour-hot-1kg.png')] as const

interface BrandHeroProps {
  pantryHref: string
  bundlesHref: string
  onShopFlour: () => void
}

/**
 * The shop's opening, after the "Masak Lebih Mudah Lebih Sedap" campaign art, rebuilt in live type so it
 * stays sharp: logo and "mudah dan sedap!" lettering, the headline, a gold rule, then the plates on warm
 * cream. The Signature Wave runs into a green band that holds the trust points.
 */
export function BrandHero({ pantryHref, bundlesHref, onShopFlour }: BrandHeroProps) {
  return (
    <section className="bhero" aria-labelledby="shop-hero-title">
      <div className="bhero__stage">
      <img className="bhero__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} />
      <div className="wrap bhero__grid">
        <div className="bhero__copy">
          <div className="bhero__brand">
            <img className="bhero__logo" src={LOGO.src} alt={LOGO.alt} width={LOGO_SIZE.width} height={LOGO_SIZE.height} />
            <img className="bhero__tagline" src={TAGLINE.src} alt={TAGLINE.alt} lang="ms" width={555} height={105} />
          </div>
          <h1 id="shop-hero-title" lang="ms">
            <span>Masak</span> <span>lebih mudah,</span> <span>lebih sedap.</span>
          </h1>
          <span className="bhero__rule" aria-hidden="true" />
          <p className="bhero__lede">
            The official Bestari shop: frying flour, seasonings and premixes, sent straight from our factory.
          </p>
          <div className="bhero__ctas">
            <a className="btn btn-brand" href={pantryHref} onClick={onShopFlour}>
              Shop frying flour <span className="arr" aria-hidden="true">→</span>
            </a>
            <a className="btn btn-outline" href={bundlesHref}>
              See bundles
            </a>
          </div>
        </div>
        <div className="bhero__visual">
          {PACKS.map((src, index) => (
            <img
              key={src}
              className={`bhero__pack bhero__pack--${index === 0 ? 'a' : 'b'}`}
              src={src}
              alt=""
              width={1024}
              height={1024}
            />
          ))}
          <img className="bhero__plates" src={PLATES} alt="Two plates of crispy fried chicken" width={860} height={480} />
        </div>
      </div>
      <SignatureWave className="bhero__wave" />
      </div>
      <div className="bhero__band gold-edge">
        <ul className="wrap perks" aria-label="Why shop with Bestari">
          {PERKS.map((perk) => (
            <li key={perk.title}>
              <b>{perk.title}</b>
              <span>{perk.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
