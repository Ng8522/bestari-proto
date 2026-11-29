import { useId } from 'react'
import './signature-wave.css'

/* One curve, drawn in a 1440 × 128 box: high on the left, a long dip towards the right and a lift at the
   edge, as in the guideline's graphic element. The gold line runs along the top of the lighter green. */
const GOLD_CURVE = 'M0 18 C 300 2, 700 48, 1000 82 C 1160 100, 1330 78, 1440 54'
const HIGH_FILL = `${GOLD_CURVE} L1440 128 L0 128 Z`
const LOW_FILL = 'M0 56 C 320 40, 720 80, 1020 104 C 1180 116, 1340 100, 1440 84 L1440 128 L0 128 Z'

interface SignatureWaveProps {
  /** Sets the colours: the ground above the wave and the two greens below it (see signature-wave.css). */
  className?: string
}

/**
 * The Bestari Signature Wave: a gold line over two greens. It closes a cream section and opens the green
 * one under it, so the lower green must match the next section's ground.
 */
export function SignatureWave({ className }: SignatureWaveProps) {
  const goldId = `wave-gold-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg
      className={className ? `wave ${className}` : 'wave'}
      viewBox="0 0 1440 128"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={goldId} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#a8762f" />
          <stop offset="0.2" stopColor="#f3dc9a" />
          <stop offset="0.42" stopColor="#c8963f" />
          <stop offset="0.62" stopColor="#fff1bd" />
          <stop offset="0.84" stopColor="#b98535" />
          <stop offset="1" stopColor="#e6c37a" />
        </linearGradient>
      </defs>
      <path className="wave__hi" d={HIGH_FILL} />
      <path className="wave__lo" d={LOW_FILL} />
      <path className="wave__gold" d={GOLD_CURVE} fill="none" stroke={`url(#${goldId})`} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
