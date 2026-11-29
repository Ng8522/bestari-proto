import { useCallback, useId, useRef, useState } from 'react'
import { MenuIcon, useDismiss } from '../../components/chrome'
import { NavDropdown } from '../../components/NavDropdown'
import { SmartLink } from '../../components/routing'
import { SHOP_CTA } from '../../content/site'
import { HEADER_LINKS, HEADER_SCRIM_OFFSET_PX, HEADER_SOLID_RATIO, HOME_LOGO } from './data'
import { useScrolledPast } from './useHomeMotion'

/**
 * The home page's own fixed header: transparent on the hero's cream, a warm cream bar with a gold
 * hairline once the page starts scrolling (so the page slides under the links), and the same bar past
 * 85% of the viewport. At 900px and below the links fold into a hamburger-menu disclosure.
 */
export function HomeHeader() {
  const isScrolled = useScrolledPast(0, HEADER_SCRIM_OFFSET_PX)
  const isSolid = useScrolledPast(HEADER_SOLID_RATIO)
  const [isMenuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  useDismiss(isMenuOpen, closeMenu, headerRef, toggleRef)

  const className = ['hdr', isScrolled ? 'scrolled' : '', isSolid ? 'solid' : '', isMenuOpen ? 'open' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={className} ref={headerRef}>
      <div className="wrap">
        <a className="logo" href="#top" onClick={closeMenu}>
          <img src={HOME_LOGO.src} alt={HOME_LOGO.alt} width="289" height="147" />
        </a>
        <button
          type="button"
          className="toggle"
          ref={toggleRef}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon />
        </button>
        <nav className="menu" id={menuId} aria-label="Main" data-open={isMenuOpen}>
          <ul>
            {HEADER_LINKS.map((link) => {
              const headerLink = (
                <SmartLink href={link.href} onClick={closeMenu}>
                  {link.label}
                </SmartLink>
              )
              return link.children ? (
                <NavDropdown key={link.href} label={link.label} links={link.children} onNavigate={closeMenu}>
                  {headerLink}
                </NavDropdown>
              ) : (
                <li key={link.href}>{headerLink}</li>
              )
            })}
          </ul>
          <SmartLink className="btn shop shop--menu" href={SHOP_CTA.href} onClick={closeMenu}>
            {SHOP_CTA.label} <span className="arr" aria-hidden="true">→</span>
          </SmartLink>
        </nav>
        <SmartLink className="btn shop shop--bar" href={SHOP_CTA.href}>
          {SHOP_CTA.label} <span className="arr" aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </header>
  )
}
