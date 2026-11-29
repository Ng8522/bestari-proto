import { DishScene } from '../../components/catalogue'
import { PageHero } from '../../components/PageHero'
import { COMMITMENT, CONTACT, HERO, PILLARS, REPORTS, REPORTS_SECTION, type SustainabilityReport } from './data'
import { PillarRing } from './PillarRing'

/**
 * The shared PageHero (tagline, title, supporting message, the dish and packs on the kitchen table), then
 * the lead paragraph and the jumps to the reports and the pillars.
 */
export function HeroSection() {
  return (
    <>
      <PageHero
        titleId="sus-hero-title"
        title={HERO.title}
        support={HERO.support}
        image={
          <DishScene
            left={['p-spices.png', 'p-starch.png']}
            right={['p-salt.png', 'p-custard.png']}
            label="A plate of crispy fried chicken on the kitchen table, with Bestari spices, potato starch, Himalayan rock salt and custard powder beside it"
          />
        }
      />
      <div className="wrap page-lead">
        <p className="page-lead__text">{HERO.lede}</p>
        <div className="page-lead__actions">
          <a className="btn btn-brand" href={`#${REPORTS_SECTION.id}`}>
            Our sustainability reporting <span className="arr" aria-hidden="true">↓</span>
          </a>
          <a className="btn btn-outline" href={`#${PILLARS[0].id}`}>
            Explore our pillars
          </a>
        </div>
      </div>
    </>
  )
}

/** Commitment copy and pillar links, beside the ring diagram. */
export function CommitmentSection() {
  return (
    <section className="sus-commit" aria-labelledby="sus-commit-title">
      <div className="wrap sus-commit__grid">
        <div className="sus-commit__copy">
          <h2 id="sus-commit-title" className="reveal">
            {COMMITMENT.title}
          </h2>
          {COMMITMENT.body.map((paragraph) => (
            <p key={paragraph} className="reveal">
              {paragraph}
            </p>
          ))}
          <nav aria-label="Sustainability pillars">
            <ol className="sus-commit__pillars">
              {PILLARS.map((pillar) => (
                <li key={pillar.id} className="reveal">
                  <a className={`sus-chip sus-tone--${pillar.tone}`} href={`#${pillar.id}`}>
                    <span className="sus-chip__num">{pillar.number}</span>
                    {pillar.short}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div className="sus-commit__ring reveal">
          <PillarRing />
        </div>
      </div>
    </section>
  )
}

/** Report downloads (or "coming soon" until published), then the enquiry email. */
export function ReportsSection() {
  return (
    <section id={REPORTS_SECTION.id} className="sus-reports" aria-labelledby="sus-reports-title">
      <div className="wrap">
        <div className="sus-reports__grid">
          <div className="reveal">
            <p className="eyebrow">Reports</p>
            <h2 id="sus-reports-title">{REPORTS_SECTION.title}</h2>
            <p className="sus-reports__lede">{REPORTS_SECTION.lede}</p>
          </div>
          <ul className="sus-reports__list">
            {REPORTS.map((report) => (
              <li key={report.title} className="reveal">
                <ReportItem report={report} />
              </li>
            ))}
          </ul>
        </div>
        <div className="sus-contact reveal">
          <div>
            <h3>{CONTACT.title}</h3>
            <p>{CONTACT.text}</p>
          </div>
          <a className="btn btn-brand" href={CONTACT.link.href}>
            Email {CONTACT.link.label} <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function ReportItem({ report }: { report: SustainabilityReport }) {
  if (!report.href) {
    return (
      <div className="sus-report sus-report--pending">
        <span className="sus-report__title">{report.title}</span>
        <span className="sus-report__note">{report.note}</span>
        <span className="sus-report__status">Coming soon</span>
      </div>
    )
  }
  return (
    <a className="sus-report" href={report.href} target="_blank" rel="noopener noreferrer">
      <span className="sus-report__title">{report.title}</span>
      <span className="sus-report__note">{report.note}</span>
      <span className="sus-report__status">
        Download PDF <span aria-hidden="true">↓</span>
      </span>
    </a>
  )
}
