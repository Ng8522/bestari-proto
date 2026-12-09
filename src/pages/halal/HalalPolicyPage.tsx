import { useRef } from 'react'
import { DishScene } from '../../components/catalogue'
import { useScrollReveal } from '../../components/motion'
import { PageHero } from '../../components/PageHero'
import { useDocumentTitle } from '../../components/routing'
import { HERO } from './data'
import { CommitmentsSection, ScopeSection, StatementSection } from './sections'
import './halal.css'

/** The Halal policy for the public. Rendered inside Layout. */
export function HalalPolicyPage() {
  useDocumentTitle('Halal Policy')
  const rootRef = useRef<HTMLDivElement>(null)
  useScrollReveal(rootRef)

  return (
    <div className="halal" ref={rootRef}>
      <PageHero
        titleId="halal-hero-title"
        title={HERO.title}
        support={HERO.support}
        image={
          <DishScene
            left={['p-curry-meat.png', 'p-flour-original-1kg.png']}
            right={['p-tempura-500g.png', 'p-spices.png']}
            label="A plate of crispy fried chicken on the kitchen table, with Bestari curry powder, coating mix, tempura batter and chilli powder beside it"
          />
        }
      />
      <StatementSection />
      <CommitmentsSection />
      <ScopeSection />
    </div>
  )
}
