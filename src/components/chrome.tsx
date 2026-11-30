import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'
import { BrandValues } from './BrandValues'
import { NavDropdown } from './NavDropdown'
import { SignatureWave } from './SignatureWave'
import { SmartLink } from './routing'
import { SocialIcons } from './SocialIcons'
import {
  asset,
  CERT_STRIP,
  COMPANY,
  FOOTER_COLUMNS,
  FOOTER_NAME,
  LEGAL,
  LOGO,
  LOGO_SIZE,
  MAIN_NAV,
  SHOP_CTA,
  SOCIAL_LINKS,
  TAGLINE,
} from '../content/site'

/** The tagline lettering in Warm Cream, for the green footer. */
const TAGLINE_CREAM = asset('brand/tagline-cream.png')

/** Closes a disclosure on Escape (returning focus to its toggle) or on a click outside `containerRef`. */
export function useDismiss(
  isOpen: boolean,
  close: () => void,
  containerRef: React.RefObject<HTMLElement | null>,
  toggleRef: React.RefObject<HTMLElement | null>,
): void {
  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      close()
      toggleRef.current?.focus()
    }
    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) close()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isOpen, close, containerRef, toggleRef])
}

/** Three-line "hamburger" glyph for the mobile menu toggles; it turns into an X while the menu is open. */
export function MenuIcon() {
  return (
    <span className="burger" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  )
}

/** Sticky inner-page header: a Warm Cream bar with the guideline's logo, centred links and a green "Shop online". */
export function SiteHeader() {
  const [isMenuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()
  const closeMenu = () => setMenuOpen(false)
  useDismiss(isMenuOpen, closeMenu, headerRef, toggleRef)

  return (
    <header className="nav" ref={headerRef}>
      <div className="wrap wrap--wide nav__bar">
        <Link className="nav__logo" to="/" onClick={closeMenu}>
          <img src={LOGO.src} alt={LOGO.alt} width={LOGO_SIZE.width} height={LOGO_SIZE.height} />
        </Link>
        <button
          type="button"
          className="nav__toggle"
          ref={toggleRef}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon />
        </button>
        <nav className="nav__menu" id={menuId} aria-label="Main" data-open={isMenuOpen}>
          <ul className="nav__links">
            {MAIN_NAV.map((link) => {
              const navLink = (
                <NavLink to={link.href} end onClick={closeMenu}>
                  {link.label}
                </NavLink>
              )
              return link.children ? (
                <NavDropdown key={link.href} label={link.label} links={link.children} onNavigate={closeMenu}>
                  {navLink}
                </NavDropdown>
              ) : (
                <li key={link.href}>{navLink}</li>
              )
            })}
          </ul>
          <SmartLink className="btn btn-brand nav__shop" href={SHOP_CTA.href} onClick={closeMenu}>
            {SHOP_CTA.label} <span className="arr" aria-hidden="true">→</span>
          </SmartLink>
        </nav>
        <SmartLink className="btn btn-brand nav__shop" href={SHOP_CTA.href}>
          {SHOP_CTA.label} <span className="arr" aria-hidden="true">→</span>
        </SmartLink>
      </div>
    </header>
  )
}

/**
 * Bestari Green footer, under a Signature Wave, laid out like the guideline's catalogue back cover: the logo,
 * the cream "mudah dan sedap!" lettering, "Good food brings people together" and the circled values, then
 * the address, certifications and three link columns.
 */
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap wrap--wide">
        <div className="foot__brand">
          <img className="foot__logo" src={LOGO.src} alt={LOGO.alt} width={LOGO_SIZE.width} height={LOGO_SIZE.height} loading="lazy" />
          <img className="foot__tagline" src={TAGLINE_CREAM} alt={TAGLINE.alt} lang="ms" width={555} height={105} loading="lazy" />
          <p className="foot__support">Good food brings people together</p>
          <BrandValues className="values--on-green" />
        </div>
        <div className="foot__grid">
          <div>
            <p className="foot__address">
              <strong className="foot__name">{FOOTER_NAME}</strong>
              <br />
              {COMPANY.addressLines.join(' ')}
              <br />
              <a href={COMPANY.phone.href}>{COMPANY.phone.label}</a> ·{' '}
              <a href={COMPANY.email.href}>{COMPANY.email.label}</a>
            </p>
            <SocialIcons className="foot__social" links={SOCIAL_LINKS} label="Follow us" />
            <div className="foot__certs">
              <img src={CERT_STRIP.src} alt={CERT_STRIP.alt} loading="lazy" />
            </div>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="foot__heading">{column.title}</h2>
              <ul className="foot__links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink href={link.href}>{link.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="foot__bottom">
          <span>{LEGAL.copyright}</span>
          <span>{LEGAL.links}</span>
        </div>
      </div>
    </footer>
  )
}

/** Frame for the inner corporate pages (About, Investor Relations, Onsite Outlets, 404). */
export function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SignatureWave className="wave--to-foot" />
      <SiteFooter />
    </>
  )
}
