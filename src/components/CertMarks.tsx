import { asset } from '../content/site'
import './brand.css'

interface CertMark {
  file: string
  alt: string
  width: number
  height: number
}

/**
 * Bestari's own vector artwork ("certification logos.ai"). Buatan Malaysia's white lettering is set in black
 * (buatan-malaysia-dark.svg) so it sits on the same light tile as the others; the rest are unaltered.
 * Sizes give the proportions only.
 */
const CERT_MARKS: readonly CertMark[] = [
  { file: 'iso-22000.svg', alt: 'ISO 22000 food safety management, system certified', width: 65, height: 35 },
  { file: 'haccp.svg', alt: 'HACCP food safety management, system certified', width: 65, height: 35 },
  { file: 'buatan-malaysia-dark.svg', alt: 'Buatan Malaysia, Made in Malaysia', width: 37, height: 36 },
  { file: 'mesti.svg', alt: 'MeSTI, Kementerian Kesihatan Malaysia', width: 76, height: 36 },
  { file: 'halal.svg', alt: 'Halal Malaysia, MS1500, 1018-05/2004', width: 66, height: 81 },
]

/** The certification marks, each on its own tile so they sit at one size (footer and About's HQ card). */
export function CertMarks({ className }: { className?: string }) {
  return (
    <ul className={className ? `certs ${className}` : 'certs'} aria-label="Certifications">
      {CERT_MARKS.map((mark) => (
        <li key={mark.file}>
          <img src={asset(`certs/${mark.file}`)} alt={mark.alt} width={mark.width} height={mark.height} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}
