import { usePrefersReducedMotion } from './motion'
import './back-to-top.css'

/**
 * A round "Back to top" button, always shown in the bottom-right corner of every page: Bestari Green with
 * a gold ring and a cream arrow. It glides to the top, or jumps there when the visitor prefers less motion.
 */
export function BackToTop() {
  const isReducedMotion = usePrefersReducedMotion()
  return (
    <button
      type="button"
      className="to-top"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: isReducedMotion ? 'auto' : 'smooth' })}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  )
}
