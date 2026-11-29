import { DishScene } from '../../components/catalogue'
import { PageHero } from '../../components/PageHero'
import { headingId } from './data'

/**
 * IR Home: the shared PageHero, kept short: the tagline, the headline, the supporting message and the dish,
 * its Signature Wave running straight into the green price strip. The IPO figures live on the IPO Centre's
 * overview, one click away in the menu under the strip.
 */
export function IrHero() {
  return (
    <PageHero
      className="pg-hero--compact"
      titleId={headingId('hero')}
      title="Bestari Food Berhad is going public."
      support="Main Market of Bursa Malaysia · Shariah-compliant"
      into="green"
      image={<DishScene label="A plate of crispy fried chicken on the kitchen table, garlic and black pepper beside it" />}
    />
  )
}
