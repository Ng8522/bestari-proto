import { asset } from '../content/site'
import './brand.css'

/**
 * The certification marks, each on its own tile so they sit at one size (footer and About's HQ card).
 * ISO 22000, HACCP and Buatan Malaysia are lettering, so they are drawn here and stay sharp at any size.
 * MeSTI and Halal are official marks: they are the supplied artwork, unaltered, shown no larger than its
 * own pixels. Swap in the vector originals when Bestari sends them.
 */
export function CertMarks({ className }: { className?: string }) {
  return (
    <ul className={className ? `certs ${className}` : 'certs'} aria-label="Certifications">
      <li>
        <SystemMark name="ISO 22000" font="var(--serif)" />
      </li>
      <li>
        <SystemMark name="HACCP" font="var(--sans)" />
      </li>
      <li>
        <svg viewBox="0 0 110 60" role="img" aria-label="Buatan Malaysia">
          <g fill="currentColor" textAnchor="middle" style={{ fontFamily: 'var(--sans)' }} fontWeight="700" fontSize="19">
            <text x="55" y="27">
              BUATAN
            </text>
            <text x="55" y="48">
              MALAYSIA
            </text>
          </g>
        </svg>
      </li>
      <li>
        <img src={asset('certs/mesti.png')} alt="MeSTI, Kementerian Kesihatan Malaysia" width={106} height={52} loading="lazy" />
      </li>
      <li>
        <img src={asset('certs/halal.png')} alt="Halal Malaysia, MS1500:2009, 1018-05/2004" width={95} height={125} loading="lazy" />
      </li>
    </ul>
  )
}

interface SystemMarkProps {
  name: 'ISO 22000' | 'HACCP'
  font: string
}

/** The framed "Food Safety Management / name / System Certified" badge. */
function SystemMark({ name, font }: SystemMarkProps) {
  return (
    <svg viewBox="0 0 110 60" role="img" aria-label={`${name} food safety management, system certified`}>
      <rect x="1" y="1" width="108" height="58" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 15.5h100M5 44.5h100" stroke="currentColor" strokeWidth="1" />
      <g fill="currentColor" textAnchor="middle" style={{ fontFamily: font }}>
        <text x="55" y="11.5" fontSize="8" fontWeight="600" textLength="98" lengthAdjust="spacingAndGlyphs">
          Food Safety Management
        </text>
        <text x="55" y="38" fontSize="22" fontWeight="700" textLength="96" lengthAdjust="spacingAndGlyphs">
          {name}
        </text>
        <text x="55" y="54" fontSize="8" fontWeight="600">
          System Certified
        </text>
      </g>
    </svg>
  )
}
