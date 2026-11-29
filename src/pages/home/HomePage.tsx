import { SiteFooter } from '../../components/chrome'
import { useDocumentTitle } from '../../components/routing'
import { SignatureWave } from '../../components/SignatureWave'
import { BrandHero } from './BrandHero'
import { FeatureSpread, IntroBand, IpoBand, ProductRanges } from './bands'
import { HomeHeader } from './HomeHeader'
import './home.css'

/**
 * Home, in five sections, each laid out like the Brand Identity Guideline's layout structure (headline,
 * supporting message, one big food or packaging image, the Signature Wave): the brand hero, about us,
 * the Fried Coating Range spread, Our Product Range and going public. It draws its own header.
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
        <FeatureSpread />
        <ProductRanges />
        <SignatureWave className="wave--to-brand" />
        <IpoBand />
      </main>
      <SiteFooter />
    </div>
  )
}
