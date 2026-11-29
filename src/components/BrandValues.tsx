import { BRAND_VALUES, type BrandValue, type BrandValueId } from '../content/site'
import './brand.css'

interface BrandValuesProps {
  items?: readonly BrandValue[]
  className?: string
}

/** The guideline's circled values: a line icon in a ring over its label, with gold rules between them. */
export function BrandValues({ items = BRAND_VALUES, className }: BrandValuesProps) {
  return (
    <ul className={className ? `values ${className}` : 'values'}>
      {items.map((value) => (
        <li key={value.id}>
          <span className="values__icon">
            <ValueIcon id={value.id} />
          </span>
          {value.label}
        </li>
      ))}
    </ul>
  )
}

/** Line icons drawn like the guideline's circled icons. */
function ValueIcon({ id }: { id: BrandValueId }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {id === 'quality' && (
        <>
          <path d="M5 19c0-8.5 5.2-13.4 14-14 0 9-5.3 14-14 14Z" />
          <path d="M5 19 13.5 10.5" />
        </>
      )}
      {id === 'flavour' && (
        <>
          <path d="M7.5 14.5a3.8 3.8 0 0 1-.6-7.5 5 5 0 0 1 10.2 0 3.8 3.8 0 0 1-.6 7.5" />
          <path d="M7.5 13v6h9v-6" />
          <path d="M7.5 16.5h9" />
        </>
      )}
      {id === 'kitchen' && (
        <>
          <circle cx="12" cy="8" r="2.6" />
          <circle cx="5.8" cy="10" r="1.9" />
          <circle cx="18.2" cy="10" r="1.9" />
          <path d="M7.4 19a4.6 4.6 0 0 1 9.2 0" />
          <path d="M2.6 18.2a3.3 3.3 0 0 1 4.6-3" />
          <path d="M21.4 18.2a3.3 3.3 0 0 0-4.6-3" />
        </>
      )}
      {id === 'easy' && (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7.5V12l3 2" />
        </>
      )}
    </svg>
  )
}
