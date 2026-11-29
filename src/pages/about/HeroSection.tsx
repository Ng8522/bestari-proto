import { DishScene } from '../../components/catalogue'
import { PageHero } from '../../components/PageHero'
import { LetterReveal } from '../../components/text'
import { HERO_CAPTIONS, HERO_LINES } from './data'

/** The second line continues the first line's 50ms letter stagger (the handoff's data-d=".3"). */
const SECOND_LINE_START = Array.from(HERO_LINES.first).length

/**
 * 01 Hero, on the guideline's layout structure: the tagline, "We are Bestari." rising letter by letter,
 * the supporting message, and the dish on the kitchen table with Bestari packs beside it.
 */
export function HeroSection() {
  return (
    <PageHero
      className="ah"
      titleId="about-hero-title"
      title={
        <>
          <span className="s1">
            <LetterReveal text={HERO_LINES.first} />
          </span>{' '}
          <span className="s2">
            <LetterReveal text={HERO_LINES.second} startIndex={SECOND_LINE_START} />
          </span>
        </>
      }
      support={HERO_CAPTIONS[1]}
      image={
        <DishScene
          left={['p-tempura-500g.png', 'p-flour-original-1kg.png']}
          right={['p-saltedegg-800g.png', 'p-chickenstock-1kg.png']}
          label="A plate of crispy fried chicken on the kitchen table, with Bestari tempura flour, crispy frying flour, golden salted egg seasoning and chicken stock beside it"
        />
      }
    />
  )
}
