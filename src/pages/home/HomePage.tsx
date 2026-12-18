import { SiteFooter } from '../../components/chrome'
import { useDocumentTitle } from '../../components/routing'
import { SignatureWave } from '../../components/SignatureWave'
import { BrandHero } from './BrandHero'
import { IntroBand, OurProducts } from './bands'
import { CookingVideos } from './CookingVideos'
import { HomeHeader } from './HomeHeader'
import './home.css'

/**
 * Home, in four sections, each laid out like the Brand Identity Guideline's layout structure (headline,
 * supporting message, one big food or packaging image, the Signature Wave): the brand hero, about us,
 * Our Products and cooking videos. It draws its own header.
 */
export function HomePage() {
  useDocumentTitle()

  return (
    <div className="home">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <HomeHeader />
      <main id="main">
        <BrandHero />
        <IntroBand />
        <OurProducts />
        <CookingVideos />
      </main>
      <SignatureWave className="wave--to-foot" />
      <SiteFooter />
    </div>
  )
}
