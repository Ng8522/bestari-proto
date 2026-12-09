import { COMPANY } from '../../content/site'
import {
  COMMITMENTS,
  COMMITMENTS_SECTION,
  CONTACT,
  HALAL_MARK,
  KITCHEN_PHOTO,
  MARK_NOTE,
  OBJECTIVES,
  OBJECTIVES_SECTION,
  POWDER_PHOTO,
  SCOPE,
  type ObjectiveIconId,
} from './data'

/** Commitments shown beside the first picture; the rest go beside the second. */
const FIRST_GROUP_SIZE = 3

/** The policy statement and its three objectives, beside the official mark. */
export function StatementSection() {
  return (
    <section className="wrap halal-statement" aria-labelledby="halal-objectives-title">
      <div className="halal-statement__copy reveal">
        <p className="halal-statement__text">
          Halal comes first in everything we make at <strong>{COMPANY.name}</strong>. Every product is{' '}
          <strong>certified Halal by JAKIM</strong>, the Department of Islamic Development Malaysia, and we follow its
          requirements from choosing ingredients to sealing each pack.
        </p>
        <h2 id="halal-objectives-title">{OBJECTIVES_SECTION.title}</h2>
        <ul className="halal-objectives">
          {OBJECTIVES.map((objective) => (
            <li key={objective.icon}>
              <ObjectiveIcon id={objective.icon} />
              {objective.text}
            </li>
          ))}
        </ul>
      </div>
      <figure className="halal-mark reveal">
        <img src={HALAL_MARK.src} alt={HALAL_MARK.alt} width={200} height={248} />
        <figcaption>{MARK_NOTE}</figcaption>
      </figure>
    </section>
  )
}

/** Line icons in the weight of the guideline's circled icons (BrandValues). */
function ObjectiveIcon({ id }: { id: ObjectiveIconId }) {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === 'integrity' && (
        <>
          <path d="M12 3 5 5.8v5.4c0 4.5 2.9 7.9 7 9.8 4.1-1.9 7-5.3 7-9.8V5.8L12 3Z" />
          <path d="m8.8 11.9 2.3 2.3 4.2-4.6" />
        </>
      )}
      {id === 'safety' && (
        <>
          <path d="M4 11.5h16a8 8 0 0 1-5 7.4V20H9v-1.1a8 8 0 0 1-5-7.4Z" />
          <path d="M9 8.5c-1-1.3 1-2.2 0-3.5M13 8.5c-1-1.3 1-2.2 0-3.5" />
        </>
      )}
      {id === 'standards' && (
        <>
          <path d="M12 4v16M8 20h8M5 7h14" />
          <path d="m5 7-2.5 6h5L5 7ZM19 7l-2.5 6h5L19 7Z" />
          <path d="M2.5 13a2.5 2.5 0 0 0 5 0M16.5 13a2.5 2.5 0 0 0 5 0" />
        </>
      )}
    </svg>
  )
}

/** Six numbered commitments in two groups, each beside a picture, with the sides swapped for the second. */
export function CommitmentsSection() {
  return (
    <section className="wrap halal-commitments" aria-labelledby="halal-commitments-title">
      <div className="halal-commitments__head reveal">
        <h2 id="halal-commitments-title">{COMMITMENTS_SECTION.title}</h2>
      </div>
      <div className="halal-commitments__grid">
        <CommitmentList from={0} to={FIRST_GROUP_SIZE} />
        <img className="halal-picture reveal" src={KITCHEN_PHOTO.src} alt={KITCHEN_PHOTO.alt} width={1024} height={445} loading="lazy" />
        <img className="halal-picture halal-picture--second reveal" src={POWDER_PHOTO.src} alt={POWDER_PHOTO.alt} width={1200} height={675} loading="lazy" />
        <CommitmentList from={FIRST_GROUP_SIZE} to={COMMITMENTS.length} />
      </div>
    </section>
  )
}

function CommitmentList({ from, to }: { from: number; to: number }) {
  return (
    <ol className="halal-list reveal" start={from + 1}>
      {COMMITMENTS.slice(from, to).map((commitment, index) => (
        <li key={commitment.title}>
          <span className="halal-list__num" aria-hidden="true">
            {from + index + 1}
          </span>
          <div>
            <h3>{commitment.title}</h3>
            <p>{commitment.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** Who the policy covers, and where to ask about it, on one card. */
export function ScopeSection() {
  return (
    <section className="wrap halal-scope" aria-labelledby="halal-scope-title">
      <div className="halal-scope__card reveal">
        <div>
          <h2 id="halal-scope-title">{SCOPE.title}</h2>
          <p>{SCOPE.text}</p>
        </div>
        <div>
          <h2>{CONTACT.title}</h2>
          <p>{CONTACT.text}</p>
          <a className="btn btn-brand" href={CONTACT.link.href}>
            Email {CONTACT.link.label} <span className="arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
