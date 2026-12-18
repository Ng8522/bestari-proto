import type { ReactNode } from 'react'
import { KITCHEN_BACKDROP, LOGO, LOGO_SIZE, TAGLINE } from '../content/site'
import { SignatureWave } from './SignatureWave'
import './page-hero.css'

interface PageHeroProps {
  /** id of the h1, which names the hero. */
  titleId: string
  title: ReactNode
  /** The guideline's supporting message: one short line, set in spaced capitals between gold rules. */
  support: ReactNode
  /** The page's hero food or packaging image. It stands on the Signature Wave. */
  image?: ReactNode
  /** Breadcrumbs or other way-finding, drawn above the structure at the top left. */
  crumbs?: ReactNode
  /** The ground under the wave: "cream" draws a gold line under it; "green" runs into a green section. */
  into?: 'cream' | 'green'
  className?: string
}

/**
 * The opening of every inner page, built on the Brand Identity Guideline's layout structure: the logo over the
 * "mudah dan sedap!" tagline, the headline, the supporting message, the
 * hero food or packaging image and the Signature Wave, on the guideline's soft-focus kitchen table.
 * Nothing else goes in it: lead paragraphs and buttons belong in the section that follows.
 */
export function PageHero({ titleId, title, support, image, crumbs, into = 'cream', className }: PageHeroProps) {
  const classes = ['pg-hero', `pg-hero--into-${into}`, image ? null : 'pg-hero--bare', className].filter(Boolean).join(' ')
  return (
    <section className={classes} aria-labelledby={titleId}>
      <img className="pg-hero__backdrop" src={KITCHEN_BACKDROP.src} alt="" width={1600} height={900} />
      {crumbs && <div className="wrap wrap--wide pg-hero__crumbs">{crumbs}</div>}
      <div className="wrap pg-hero__stack">
        <div className="pg-hero__lockup">
          {/* The header's logo already names the site, so this one is not read out again. */}
          <img className="pg-hero__logo" src={LOGO.src} alt="" width={LOGO_SIZE.width} height={LOGO_SIZE.height} />
          <img className="pg-hero__tagline" src={TAGLINE.src} alt={TAGLINE.alt} lang="ms" width={555} height={105} />
        </div>
        <h1 id={titleId}>{title}</h1>
        <p className="pg-hero__support">{support}</p>
        {image && <div className="pg-hero__image">{image}</div>}
      </div>
      <SignatureWave className="wave--page-hero" />
    </section>
  )
}
