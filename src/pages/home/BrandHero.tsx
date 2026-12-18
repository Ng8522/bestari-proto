import { HERO_DISH, HOME_LOGO, KITCHEN_BACKDROP, TAGLINE } from './data'
import { SignatureWave } from '../../components/SignatureWave'

/**
 * 01 Hero: the guideline's layout structure and nothing else, centred top to bottom:
 * logo + tagline, headline, supporting message, the hero dish, and the Signature Wave.
 * The brand values and the buttons live in the intro band below, so the hero keeps its clean space.
 */
export function BrandHero() {
  return (
    <section className="bh" id="top" aria-labelledby="hero-title">
      <img className="bh__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} />
      <div className="wrap bh__stack">
        <div className="bh__lockup">
          <img className="bh__logo" src={HOME_LOGO.src} alt={HOME_LOGO.alt} width={289} height={147} />
          <img className="bh__tagline" src={TAGLINE.src} alt={TAGLINE.alt} lang="ms" width={555} height={105} />
        </div>
        {/* Placeholder copy until Bestari confirms the headline and supporting message. */}
        <h1 id="hero-title">Lorem ipsum dolor sit</h1>
        <p className="bh__support">Lorem ipsum dolor sit amet</p>
        <img className="bh__dish" src={HERO_DISH.src} alt={HERO_DISH.alt} width={536} height={270} fetchPriority="high" />
      </div>
      <SignatureWave className="wave--hero" />
    </section>
  )
}
