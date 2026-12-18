import { useRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, renderHook, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../App'
import { COMPANY, FOOTER_COLUMNS, FOOTER_NAME, ROUTES, SOCIAL_LINKS } from '../content/site'
import { useInView, usePrefersReducedMotion, useScrollReveal } from './motion'
import { PageHero } from './PageHero'
import { LetterReveal, Ph } from './text'

function renderAt(path: string) {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  return { user }
}

describe('SiteHeader', () => {
  it('links the corporate pages and marks the current one', () => {
    renderAt(ROUTES.about)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'About Us' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
    expect(within(nav).getByRole('link', { name: 'Products' })).toHaveAttribute('href', ROUTES.products)
    expect(within(nav).getByRole('link', { name: 'Investor Relations' })).toHaveAttribute('href', ROUTES.investors)
    expect(within(nav).getByRole('link', { name: /Shop online/ })).toHaveAttribute('href', ROUTES.shop)
  })

  it('lists Distributors between Cooking Videos and Investor Relations', () => {
    renderAt(ROUTES.about)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Distributors' })).toHaveAttribute('href', ROUTES.distributors)
    const labels = within(nav).getAllByRole('link').map((link) => link.textContent)
    const at = labels.indexOf('Distributors')
    expect(labels.slice(at - 1, at + 2)).toEqual(['Cooking Videos', 'Distributors', 'Investor Relations'])
  })

  it('opens every shop link in a new tab', () => {
    renderAt(ROUTES.about)
    const shopLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith(ROUTES.shop))
    expect(shopLinks.length).toBeGreaterThan(0)
    shopLinks.forEach((link) => {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  it('opens the mobile menu and closes it with Escape, returning focus', async () => {
    const { user } = renderAt(ROUTES.investors)
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('closes the mobile menu when a link is followed or the page is clicked elsewhere', async () => {
    const { user } = renderAt(ROUTES.investors)
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    await user.click(within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'About Us' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    await user.click(screen.getByRole('main'))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('SiteFooter', () => {
  it('lists every footer column with working links and the company contact', () => {
    renderAt(ROUTES.distributors)
    const footer = screen.getByRole('contentinfo')
    FOOTER_COLUMNS.forEach((column) => {
      const columnNav = within(footer).getByRole('navigation', { name: column.title })
      column.links.forEach((link) =>
        expect(within(columnNav).getByRole('link', { name: link.label })).toHaveAttribute('href', link.href),
      )
    })
    expect(within(footer).getByRole('link', { name: COMPANY.email.label })).toHaveAttribute('href', COMPANY.email.href)
  })

  it('shows each certification as its own mark', () => {
    renderAt(ROUTES.home)
    const certifications = within(screen.getByRole('contentinfo')).getByRole('list', { name: 'Certifications' })
    const marks = within(certifications).getAllByRole('img')
    marks.forEach((mark) => expect(mark.getAttribute('src')).toMatch(/certs\/[\w-]+\.svg$/))
    expect(marks.map((mark) => mark.getAttribute('alt'))).toEqual([
      'ISO 22000 food safety management, system certified',
      'HACCP food safety management, system certified',
      'Buatan Malaysia, Made in Malaysia',
      'MeSTI, Kementerian Kesihatan Malaysia',
      'Halal Malaysia, MS1500, 1018-05/2004',
    ])
  })

  it('opens with the lockup and one brand line, without repeating the circled values', () => {
    renderAt(ROUTES.home)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('img', { name: 'mudah dan sedap!' })).toHaveAttribute('lang', 'ms')
    expect(within(footer).getByText('Conveniently Flavourful')).toBeInTheDocument()
    expect(within(footer).queryByText(/Good food brings people together/)).not.toBeInTheDocument()
    expect(within(footer).queryByText('Quality Ingredients')).not.toBeInTheDocument()
  })

  it('links to our distributors, and no longer to Sustainability or outlets', () => {
    renderAt(ROUTES.about)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'Our distributors' })).toHaveAttribute('href', ROUTES.distributors)
    expect(screen.queryByRole('link', { name: 'Sustainability' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /outlet/i })).not.toBeInTheDocument()
  })

  it('sends Contact to the enquiry form, not the visitor’s email app', () => {
    renderAt(ROUTES.about)
    const contact = within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Contact' })
    const href = contact.getAttribute('href') ?? ''
    expect(href).toBe(`${ROUTES.investors}/contact#enquiry`)
    expect(href).not.toMatch(/^mailto:/)
  })

  it('has the enquiry form at the end of that link', () => {
    renderAt(`${ROUTES.investors}/contact#enquiry`)
    expect(screen.getByRole('form', { name: 'Investor enquiry' })).toHaveAttribute('id', 'enquiry')
  })

  it('names the company in bold and links to Facebook, Instagram and YouTube in a new tab', () => {
    renderAt(ROUTES.home)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(FOOTER_NAME).tagName).toBe('STRONG')
    expect(FOOTER_NAME).toBe('Bestari Food Malaysia')

    const social = within(footer).getByRole('list', { name: 'Follow us' })
    expect(SOCIAL_LINKS.map((link) => link.label)).toEqual(['Facebook', 'Instagram', 'YouTube'])
    SOCIAL_LINKS.forEach((link) => {
      const anchor = within(social).getByRole('link', { name: link.label })
      expect(anchor).toHaveAttribute('href', link.href)
      expect(anchor).toHaveAttribute('target', '_blank')
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })
})

describe('Routes', () => {
  it('shows a helpful 404 inside the shared layout', () => {
    renderAt('/no-such-page')
    expect(screen.getByRole('heading', { level: 1, name: 'Page not found.' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Back to home/ })).toHaveAttribute('href', ROUTES.home)
    expect(document.title).toBe('Page not found | Bestari Food Berhad')
  })
})

describe('PageHero', () => {
  it('follows the guideline layout: tagline, headline, supporting message, hero image, then the Signature Wave', () => {
    const { container } = render(
      <PageHero titleId="t" title="Find Bestari near you." support="Onsite outlets" image={<img src="pack.png" alt="A pack" />} />,
    )
    const hero = screen.getByRole('region', { name: 'Find Bestari near you.' })
    const structure = [
      within(hero).getByRole('img', { name: 'mudah dan sedap!' }),
      within(hero).getByRole('heading', { level: 1 }),
      within(hero).getByText('Onsite outlets'),
      within(hero).getByRole('img', { name: 'A pack' }),
      container.querySelector('svg.wave') as Element,
    ]
    structure.slice(1).forEach((element, index) => {
      expect(structure[index].compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })
    expect(hero).toHaveClass('pg-hero--into-cream')
  })

  it('leaves out the image slot when a page has none', () => {
    render(<PageHero titleId="t" title="Page not found." support="Error 404" into="green" />)
    const hero = screen.getByRole('region', { name: 'Page not found.' })
    expect(hero).toHaveClass('pg-hero--bare', 'pg-hero--into-green')
    expect(hero.querySelector('.pg-hero__image')).toBeNull()
  })
})

describe('Layout', () => {
  it('closes every inner page with the Signature Wave above the green footer', () => {
    renderAt(ROUTES.about)
    const footer = screen.getByRole('contentinfo')
    expect(footer.previousElementSibling).toHaveClass('wave', 'wave--to-foot')
    expect(within(screen.getByRole('banner')).getByRole('img', { name: 'Bestari Food Berhad' }).getAttribute('src')).toContain(
      'brand/logo-chef.png',
    )
  })
})

describe('BackToTop', () => {
  it('is on every page, even at the very top, and scrolls back to the top', () => {
    for (const path of [ROUTES.home, ROUTES.about, ROUTES.products, ROUTES.shop, '/nowhere']) {
      const { unmount } = render(
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>,
      )
      expect(screen.getByRole('button', { name: 'Back to top' })).toBeVisible()
      unmount()
    }

    const scrollTo = vi.fn()
    vi.stubGlobal('scrollTo', scrollTo)
    renderAt(ROUTES.about)
    fireEvent.click(screen.getByRole('button', { name: 'Back to top' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
    vi.unstubAllGlobals()
  })
})

describe('LetterReveal', () => {
  it('keeps the readable text for assistive tech while animating each letter', () => {
    const { container } = render(
      <h1>
        <LetterReveal text="Mudah" startIndex={3} />
      </h1>,
    )
    expect(screen.getByRole('heading', { name: 'Mudah' })).toBeInTheDocument()
    const letters = container.querySelectorAll<HTMLElement>('.lr__ch')
    expect(letters).toHaveLength(5)
    expect(letters[0].style.getPropertyValue('--i')).toBe('3')
  })

  it('keeps spaces between words as plain text', () => {
    const { container } = render(<LetterReveal text="We are" />)
    expect(container.querySelectorAll('.lr__ch')).toHaveLength(5)
  })
})

describe('Ph', () => {
  it('marks placeholder content', () => {
    render(<Ph>TBA</Ph>)
    expect(screen.getByText('TBA')).toHaveClass('ph')
  })
})

describe('motion hooks', () => {
  it('reveals every .reveal element when IntersectionObserver is unavailable', () => {
    function Probe() {
      const ref = useRef<HTMLDivElement>(null)
      useScrollReveal(ref)
      return (
        <div ref={ref}>
          <p className="reveal">One</p>
          <p className="reveal">Two</p>
        </div>
      )
    }
    render(<Probe />)
    expect(screen.getByText('One')).toHaveClass('in')
    expect(screen.getByText('Two')).toHaveClass('in')
    expect(screen.getByText('Two').style.transitionDelay).toBe('70ms')
  })

  it('treats elements as in view when IntersectionObserver is unavailable', () => {
    const element = document.createElement('div')
    const { result } = renderHook(() => useInView({ current: element }))
    expect(result.current).toBe(true)
  })

  it('reports no reduced-motion preference when matchMedia is unavailable', () => {
    const { result } = renderHook(() => usePrefersReducedMotion())
    expect(result.current).toBe(false)
  })
})
