import type { ReactElement } from 'react'
import type { SocialLink, SocialPlatform } from '../content/site'

/** One 24×24 glyph per platform, drawn in currentColor so the link's colour (and hover) carries through. */
const GLYPHS: Record<SocialPlatform, ReactElement> = {
  facebook: (
    <path
      fill="currentColor"
      d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z"
    />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x={3.5} y={3.5} width={17} height={17} rx={5} />
      <circle cx={12} cy={12} r={3.8} />
      <circle cx={17.2} cy={6.8} r={0.6} fill="currentColor" stroke="none" />
    </g>
  ),
  youtube: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15.1V8.9l5.3 3.1-5.3 3.1z"
    />
  ),
}

interface SocialIconsProps {
  links: readonly SocialLink[]
  /** Accessible name of the list, e.g. "Follow us". */
  label: string
  className?: string
}

/** A row of round icon links to the brand's social pages; each opens in a new tab and is named by its platform. */
export function SocialIcons({ links, label, className }: SocialIconsProps) {
  return (
    <ul className={className} role="list" aria-label={label}>
      {links.map((link) => (
        <li key={link.platform}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label}>
            <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" focusable="false">
              {GLYPHS[link.platform]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
