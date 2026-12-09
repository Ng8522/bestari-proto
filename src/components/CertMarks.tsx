import { asset } from '../content/site'
import './brand.css'

interface CertMark {
  file: string
  alt: string
  width: number
  height: number
  /** The mark's lettering is white, so its tile is green. */
  onGreen?: boolean
}

/** Bestari's own vector artwork ("certification logos.ai"), unaltered. Sizes give the proportions only. */
const CERT_MARKS: readonly CertMark[] = [
  { file: 'iso-22000.svg', alt: 'ISO 22000 food safety management, system certified', width: 65, height: 35 },
  { file: 'haccp.svg', alt: 'HACCP food safety management, system certified', width: 65, height: 35 },
  { file: 'buatan-malaysia.svg', alt: 'Buatan Malaysia, Made in Malaysia', width: 37, height: 36, onGreen: true },
  { file: 'mesti.svg', alt: 'MeSTI, Kementerian Kesihatan Malaysia', width: 76, height: 36 },
  { file: 'halal.svg', alt: 'Halal Malaysia, MS1500, 1018-05/2004', width: 66, height: 81 },
]

/** The certification marks, each on its own tile so they sit at one size (footer and About's HQ card). */
export function CertMarks({ className }: { className?: string }) {
  return (
    <ul className={className ? `certs ${className}` : 'certs'} aria-label="Certifications">
      {CERT_MARKS.map((mark) => (
        <li key={mark.file} className={mark.onGreen ? 'certs__on-green' : undefined}>
          <img src={asset(`certs/${mark.file}`)} alt={mark.alt} width={mark.width} height={mark.height} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}
