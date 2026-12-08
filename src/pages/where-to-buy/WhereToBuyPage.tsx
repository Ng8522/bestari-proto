import { useRef, useState, type KeyboardEvent } from 'react'
import { useLocation } from 'react-router'
import { useScrollReveal } from '../../components/motion'
import { DishScene } from '../../components/catalogue'
import { PageHero } from '../../components/PageHero'
import { tabFromHash, useDocumentTitle } from '../../components/routing'
import { DISTRIBUTOR_GROUPS, type Distributor, type DistributorGroup } from '../../content/catalogue'
import { COMPANY } from '../../content/site'
import './where-to-buy.css'

type GroupId = DistributorGroup['id']

const GROUP_IDS = DISTRIBUTOR_GROUPS.map((group) => group.id)

const KEY_STEPS: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index, count) => (index + 1) % count,
  ArrowLeft: (index, count) => (index - 1 + count) % count,
  Home: () => 0,
  End: (_index, count) => count - 1,
}

/** Distributor finder (real data from the current site), styled in the handoff's visual language. */
export function WhereToBuyPage() {
  useDocumentTitle('Our distributors')
  const rootRef = useRef<HTMLDivElement>(null)
  useScrollReveal(rootRef)
  // A link can open the page on one group (distributorPath).
  const { hash } = useLocation()
  const [activeId, setActiveId] = useState<GroupId>(() => tabFromHash(hash, 'tab-', GROUP_IDS) ?? GROUP_IDS[0])
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  // WAI-ARIA tabs: arrow keys move between tabs and show their panel straight away.
  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = KEY_STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const nextIndex = step(index, DISTRIBUTOR_GROUPS.length)
    setActiveId(DISTRIBUTOR_GROUPS[nextIndex].id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="wtb" ref={rootRef}>
      <PageHero
        titleId="wtb-hero-title"
        title="Find your Bestari distributor."
        support="Across Malaysia and abroad"
        image={
          <DishScene
            left={['p-flour-garlic-1kg.png', 'p-flour-kawkaw-1kg.png']}
            right={['p-flour-mala-520g.png', 'p-saltedegg-800g.png']}
            label="A plate of crispy fried chicken on the kitchen table, with Bestari Multipurpose Crispy Frying Flour Mix in garlic, kaw kaw and mala, and golden salted egg seasoning beside it"
          />
        }
      />
      <div className="wrap page-lead">
        <p className="page-lead__text reveal">
          Bestari reaches shops and kitchens through distributors across Malaysia and abroad. Choose how you buy.
        </p>
      </div>

      <section className="wtb__list" aria-label="Distributors">
        <div className="wrap">
          <div className="wtb__tabs" role="tablist" aria-label="How you buy">
            {DISTRIBUTOR_GROUPS.map((group, index) => {
              const isActive = group.id === activeId
              return (
                <button
                  key={group.id}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  className="wtb__tab"
                  id={`tab-${group.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${group.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(group.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  {group.title}
                  <span className="wtb__count">{group.distributors.length}</span>
                </button>
              )
            })}
          </div>

          {DISTRIBUTOR_GROUPS.map((group) => (
            <div
              key={group.id}
              className="wtb__panel"
              role="tabpanel"
              id={`panel-${group.id}`}
              aria-labelledby={`tab-${group.id}`}
              hidden={group.id !== activeId}
              tabIndex={0}
            >
              <p className="wtb__description">{group.description}</p>
              <ul className="wtb__cards">
                {group.distributors.map((distributor) => (
                  <DistributorCard key={`${group.id}-${distributor.name}`} distributor={distributor} />
                ))}
              </ul>
              {group.note && <p className="wtb__note">{group.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" aria-label="Stock Bestari">
        <div className="wtb__cta reveal">
          <h2>Want to stock Bestari?</h2>
          <p>Retailers, restaurants and resellers: tell us where you are and we’ll connect you with a distributor.</p>
          <a className="btn btn-saffron" href={COMPANY.email.href}>
            Email {COMPANY.email.label} <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </div>
  )
}

function DistributorCard({ distributor }: { distributor: Distributor }) {
  return (
    <li className="wtb__card">
      <p className="eyebrow">{distributor.region}</p>
      <h2 className="wtb__name">{distributor.name}</h2>
      <p className="wtb__address">{distributor.address}</p>
      {distributor.phones.length > 0 && (
        <p className="wtb__phones">
          {distributor.phones.map((phone) => (
            <a key={phone.href} href={phone.href}>
              {phone.label}
            </a>
          ))}
        </p>
      )}
    </li>
  )
}
