import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../../App'
import { distributorPath, ROUTES } from '../../content/site'
import { categoryPath, findProductLine } from '../products/catalogue'
import { PRODUCT_CATEGORIES, PRODUCT_LINES } from '../products/data'
import { HEADER_SCRIM_OFFSET_PX, RANGE_GROUPS } from './data'

function renderHome() {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={[ROUTES.home]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  return { user }
}

function setScrollY(value: number) {
  Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value })
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  setScrollY(0)
})

describe('Home page', () => {
  it('opens on the brand hero, with the skip link, footer and default title', () => {
    renderHome()
    const hero = screen.getByRole('region', { name: 'Your Kitchen Solution' })
    expect(hero).toHaveAttribute('id', 'top')
    expect(within(hero).getByRole('heading', { level: 1, name: 'Your Kitchen Solution' })).toBeInTheDocument()
    // The guideline's layout structure and nothing else, top to bottom: logo + tagline (its own lettering),
    // headline, supporting message, hero dish. No lists or links sit between them.
    const tagline = within(hero).getByRole('img', { name: 'mudah dan sedap!' })
    expect(tagline).toHaveAttribute('lang', 'ms')
    expect(tagline.getAttribute('src')).toContain('brand/tagline-green.png')
    const structure = [
      within(hero).getByRole('img', { name: 'Bestari Food Berhad' }),
      tagline,
      within(hero).getByRole('heading', { level: 1 }),
      within(hero).getByText('Good food brings people together'),
      within(hero).getByRole('img', { name: /crispy fried chicken/ }),
    ]
    structure.slice(1).forEach((element, index) => {
      expect(structure[index].compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })
    expect(within(hero).queryAllByRole('list')).toHaveLength(0)
    expect(within(hero).queryAllByRole('link')).toHaveLength(0)
    expect(document.querySelector('.home .slogan')).toBeNull()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Scroll to content' })).not.toBeInTheDocument()
    expect(screen.queryByText('Scroll')).not.toBeInTheDocument()
    expect(document.title).toBe('Bestari Food Berhad | Mudah dan Sedap!')
  })

  it('has four sections, each with a headline and a supporting message, as in the layout structure', () => {
    renderHome()
    const main = screen.getByRole('main')
    const sections = Array.from(main.children).filter((child) => child.tagName === 'SECTION')
    expect(sections.map((section) => section.id)).toEqual(['top', 'about', 'products', 'ipo'])
    expect(sections.map((section) => section.querySelector('h1, h2')?.textContent)).toEqual([
      'Your Kitchen Solution',
      'Mudah & sedap since 2004.',
      'Our Products',
      'Bestari Food Berhad is going public.',
    ])
    // No banner slider, recipe videos, news or careers any more.
    for (const gone of ['featured', 'latest', 'careers', 'catalogue']) expect(document.getElementById(gone)).toBeNull()
    expect(screen.queryByRole('list', { name: 'Recipe videos' })).toBeNull()

    // About us: the supporting message, the three values and one way into the story.
    const intro = document.getElementById('about') as HTMLElement
    expect(within(intro).getByText('Halal food premixes, made in Malaysia')).toHaveClass('support')
    expect(within(intro).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Quality Ingredients',
      'Delicious Flavours',
      'For Every Kitchen',
    ])
    expect(within(intro).getAllByRole('link').map((link) => link.getAttribute('href'))).toEqual([ROUTES.about])
  })

  it('builds the guideline’s brand applications as live sections, not pictures of them', () => {
    renderHome()
    // No picture of a guideline page (catalogue pages, social post, photo mosaic) is placed on the page.
    const sources = Array.from(document.querySelectorAll('img')).map((image) => image.getAttribute('src') ?? '')
    expect(sources.filter((src) => /catalogue-|social-masak|kitchen-(tomatoes|window|jars|seasoning)/.test(src))).toEqual([])

    // The social post, as a card in the intro: the lockup, its line and the dish.
    const intro = document.getElementById('about') as HTMLElement
    expect(within(intro).getByText(/Masak\s*lebih mudah,\s*lebih sedap/)).toHaveAttribute('lang', 'ms')
    expect(within(intro).getByRole('img', { name: 'mudah dan sedap!' })).toBeInTheDocument()
    expect(within(intro).getByRole('img', { name: /crispy fried chicken/ })).toBeInTheDocument()
  })

  it('lumps the whole range into one Our Products section, a tab per category', async () => {
    const { user } = renderHome()
    const products = screen.getByRole('region', { name: 'Our Products' })
    expect(within(products).getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
      ...PRODUCT_CATEGORIES.map((category) => category.label),
      'Bulk packs',
    ])
    for (const group of RANGE_GROUPS) {
      await user.click(within(products).getByRole('tab', { name: group.label }))
      const panel = within(products).getByRole('tabpanel')
      expect(within(panel).getByText(group.labelMs)).toHaveAttribute('lang', 'ms')
      expect(within(panel).getAllByRole('figure').map((figure) => figure.textContent?.split(',')[0])).toEqual(
        group.packs.map((pack) => pack.name),
      )
      expect(within(panel).getByRole('link', { name: new RegExp(`See all ${group.label}`, 'i') })).toHaveAttribute(
        'href',
        categoryPath(group.id),
      )
    }
  })

  it('shows every product of the catalogue once across the category tabs', () => {
    const shown = RANGE_GROUPS.flatMap((group) => group.packs.map((pack) => pack.slug))
    expect([...shown].sort()).toEqual(PRODUCT_LINES.map((line) => line.slug).sort())
    RANGE_GROUPS.forEach((group) =>
      group.packs.forEach((pack) => expect(findProductLine(pack.slug)?.category).toBe(group.id)),
    )
  })

  it('includes the brown bulk packs, with a marked space for their photo', async () => {
    const { user } = renderHome()
    const products = screen.getByRole('region', { name: 'Our Products' })
    await user.click(within(products).getByRole('tab', { name: 'Bulk packs' }))
    const panel = within(products).getByRole('tabpanel')
    expect(within(panel).getByRole('heading', { level: 3, name: 'Brown bulk packs' })).toBeInTheDocument()
    expect(within(panel).getByText('[ brown bulk pack photo ]')).toHaveAttribute('aria-hidden', 'true')
    expect(within(panel).getByRole('link', { name: /Ask a food service distributor/ })).toHaveAttribute(
      'href',
      distributorPath('food-service'),
    )
  })

  it('shows only the settled IPO figures and one way into Investor Relations', () => {
    renderHome()
    const ipo = document.getElementById('ipo') as HTMLElement
    expect(within(ipo).getByText('Up to 133.32m')).toBeInTheDocument()
    expect(within(ipo).getByText('450.0m shares')).toBeInTheDocument()
    expect(within(ipo).queryByText('TBA')).toBeNull()
    expect(within(ipo).getByRole('link', { name: /Go to Investor Relations/ })).toHaveAttribute('href', ROUTES.investors)
  })

})

describe('Home header', () => {
  it('links home, the corporate pages and the shop, with no News link', () => {
    renderHome()
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#top')
    expect(within(nav).queryByRole('link', { name: 'Our Brands' })).not.toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'About Us' })).toHaveAttribute('href', ROUTES.about)
    expect(within(nav).getByRole('link', { name: 'Products' })).toHaveAttribute('href', ROUTES.products)
    expect(within(nav).getByRole('link', { name: 'Investor Relations' })).toHaveAttribute('href', ROUTES.investors)
    expect(within(nav).queryByRole('link', { name: 'Sustainability' })).not.toBeInTheDocument()
    expect(within(nav).queryByRole('link', { name: 'News' })).not.toBeInTheDocument()
    const shopLinks = within(screen.getByRole('banner')).getAllByRole('link', { name: /Shop online/ })
    shopLinks.forEach((link) => expect(link).toHaveAttribute('href', ROUTES.shop))
  })

  it('gains a backdrop as soon as the page scrolls so the hero title never shows through the links', async () => {
    renderHome()
    const header = screen.getByRole('banner')
    expect(header).not.toHaveClass('scrolled')

    setScrollY(HEADER_SCRIM_OFFSET_PX + 1)
    fireEvent.scroll(window)
    await waitFor(() => expect(header).toHaveClass('scrolled'))
    expect(header).not.toHaveClass('solid')

    setScrollY(0)
    fireEvent.scroll(window)
    await waitFor(() => expect(header).not.toHaveClass('scrolled'))
  })

  it('turns solid after scrolling past 85% of the viewport and clears again at the top', async () => {
    renderHome()
    const header = screen.getByRole('banner')
    expect(header).not.toHaveClass('solid')

    setScrollY(Math.ceil(window.innerHeight * 0.85) + 1)
    fireEvent.scroll(window)
    await waitFor(() => expect(header).toHaveClass('solid'))

    setScrollY(0)
    fireEvent.scroll(window)
    await waitFor(() => expect(header).not.toHaveClass('solid'))
  })

  it('opens the mobile menu and closes it with Escape, returning focus', async () => {
    const { user } = renderHome()
    const toggle = screen.getByRole('button', { name: 'Menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('banner')).toHaveClass('open')

    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })
})
