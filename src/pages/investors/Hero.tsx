import { DishScene } from '../../components/catalogue'
import { PageHero } from '../../components/PageHero'
import { headingId } from './data'

/**
 * IR Home: the shared PageHero, kept short: the tagline, the headline, the supporting message and the dish,
 * its Signature Wave running straight into the green price strip. The figures of the offering live on the Listing
 * Centre's overview, one click away in the menu under the strip.
 */
export function IrHero() {
  return (
    <PageHero
      className="pg-hero--compact"
      titleId={headingId('hero')}
      title="Bestari Food Berhad is preparing for listing."
      support="Proposed Main Market listing · Shariah-compliant"
      into="green"
      image={<DishScene label="A plate of crispy fried chicken on the kitchen table, garlic and black pepper beside it" />}
    />
  )
}
