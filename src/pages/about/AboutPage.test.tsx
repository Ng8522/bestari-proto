import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../../App'
import { asset, LOGO, ROUTES } from '../../content/site'
import { BUSINESS_PANELS, HISTORY_CARDS } from './data'

function renderPage() {
  const user = userEvent.setup()
  const view = render(
    <MemoryRouter initialEntries={[ROUTES.about]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  return { user, ...view }
}

function stubReducedMotion() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
}

function panelButton(title: string) {
  return screen.getByRole('button', { name: title })
}

function journeySection(container: HTMLElement) {
  const section = container.querySelector<HTMLElement>('#journey')
  if (!section) throw new Error('journey section missing')
  return section
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('About page', () => {
  it('shows the hero heading and sets the document title', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 1, name: 'We are Bestari.' })).toBeInTheDocument()
    expect(screen.getByText('Mudah dan sedap · Since 2004')).toBeInTheDocument()
    expect(document.title).toBe('About Us | Bestari Food Berhad')
  })

  it('renders the purpose statement word by word, with the key phrases highlighted', () => {
    const { container } = renderPage()
    const statement = container.querySelector('.purpose .big')
    expect(statement).toHaveTextContent(
      'Every great meal starts with incredible ingredients. Our ready-to-cook halal products make it easy for anyone to prepare a delicious meal, giving families more time together.',
    )
    const highlights = Array.from(statement?.querySelectorAll('.hl') ?? []).map((node) => node.textContent)
    expect(highlights).toEqual(['halal', 'anyone to prepare a delicious meal'])
    // jsdom reports a zero-size box at the top of the viewport, so scroll progress is complete.
    const words = statement?.querySelectorAll('.word') ?? []
    expect(words.length).toBeGreaterThan(25)
    expect(statement?.querySelectorAll('.word.on')).toHaveLength(words.length)
  })

  it('tells the founding story', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 2, name: 'A crispy idea that changed fried chicken night.' })).toBeInTheDocument()
    // The note stays as placeholder copy until Bestari confirms it.
    expect(screen.getByRole('heading', { name: 'Lorem ipsum dolor?' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /why “Bestari”/ })).not.toBeInTheDocument()
  })

  it('lists the history cards on the pinned journey rail, ending with the 2027 milestone', () => {
    const { container } = renderPage()
    const journey = journeySection(container)
    expect(within(journey).getByRole('heading', { level: 2, name: 'The crispy history of Bestari.' })).toBeInTheDocument()

    const cards = within(journey).getAllByRole('article')
    expect(cards).toHaveLength(HISTORY_CARDS.length)
    HISTORY_CARDS.forEach((card, index) => expect(cards[index]).toHaveTextContent(card.title))
    expect(cards.map((card) => card.querySelector('.y')?.textContent)).toEqual(['2004', 'Grow', '2020', 'Today', '2027'])
    expect(cards[cards.length - 1]).toHaveTextContent('Coming soon…')
    expect(journey).not.toHaveTextContent('And the story continues')
    expect(within(cards[3]).getByRole('heading', { name: 'Wide availability, in Malaysia and internationally' })).toBeInTheDocument()
    expect(cards[3]).toHaveTextContent('more than 15,000 retail points in Malaysia')
    const growPacks = Array.from(cards[1].querySelectorAll('img')).map((image) => image.getAttribute('src'))
    expect(growPacks).toEqual([asset('p-banana-1kg.png'), asset('p-chickenstock-1kg.png'), asset('p-msg.png')])
    expect(journey).not.toHaveClass('hist--static')
  })

  it('expands a business panel on click and on hover', async () => {
    const { user } = renderPage()
    const [premixes, ingredients, equipment] = BUSINESS_PANELS
    expect(panelButton(premixes.title)).toHaveAttribute('aria-expanded', 'true')
    expect(panelButton(ingredients.title)).toHaveAttribute('aria-expanded', 'false')

    await user.click(panelButton(ingredients.title))
    expect(panelButton(ingredients.title)).toHaveAttribute('aria-expanded', 'true')
    expect(panelButton(premixes.title)).toHaveAttribute('aria-expanded', 'false')

    await user.hover(panelButton(equipment.title))
    expect(panelButton(equipment.title)).toHaveAttribute('aria-expanded', 'true')
    expect(panelButton(ingredients.title)).toHaveAttribute('aria-expanded', 'false')
  })

  it('expands a business panel from the keyboard', async () => {
    const { user } = renderPage()
    const [premixes, , equipment, maintenance] = BUSINESS_PANELS

    panelButton(equipment.title).focus()
    await user.keyboard('{Enter}')
    expect(panelButton(equipment.title)).toHaveAttribute('aria-expanded', 'true')
    expect(panelButton(premixes.title)).toHaveAttribute('aria-expanded', 'false')

    await user.tab()
    expect(panelButton(maintenance.title)).toHaveFocus()
    await user.keyboard(' ')
    expect(panelButton(maintenance.title)).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(maintenance.body)).toHaveAttribute('id', panelButton(maintenance.title).getAttribute('aria-controls'))
  })

  it('keeps the packs out of the way of the years and titles: each has its own place in the flow', () => {
    const { container } = renderPage()
    // "2004" first, then the pack under it.
    const year = container.querySelector('.origin .yr b')
    expect(year).toHaveTextContent('2004')
    expect(year?.nextElementSibling?.tagName).toBe('IMG')
    // Each history card: the year, then the milestone and its description, then its pack at the foot.
    const cards = container.querySelectorAll('.yc')
    expect(cards.length).toBeGreaterThan(0)
    cards.forEach((card) => {
      const text = card.querySelector('.y')?.nextElementSibling
      expect(text).toHaveClass('yc-text')
      expect(text?.querySelector('h3')).not.toBeNull()
      const packs = card.querySelector('.yc__packs')
      if (packs) expect(text?.nextElementSibling).toBe(packs)
    })
  })

  it('shows several products on Food premixes and a photo place for bulk Food ingredients', () => {
    const premixes = BUSINESS_PANELS.find((panel) => panel.id === 'premixes')
    const ingredients = BUSINESS_PANELS.find((panel) => panel.id === 'ingredients')
    expect(premixes?.images?.length).toBeGreaterThan(1)
    expect(premixes?.body).toMatch(/batter mixes, seasoning mixes, single spices and cooking essentials/)
    expect(ingredients?.images).toBeUndefined()
    expect(ingredients?.photoPlaceholder).toBeTruthy()
    expect(ingredients?.body).toMatch(/bulk functional ingredients and premixed ingredients to food manufacturing factories/)
  })

  it('says “Mudah. Sedap.” without “Bersama.”', () => {
    renderPage()
    expect(screen.getByText('Mudah.')).toBeInTheDocument()
    expect(screen.getByText('Sedap.')).toBeInTheDocument()
    expect(screen.queryByText(/Bersama/)).not.toBeInTheDocument()
  })

  it('opens with the logo over the tagline', () => {
    const { container } = renderPage()
    const lockup = container.querySelector('.pg-hero__lockup')
    expect(lockup?.querySelector('.pg-hero__logo')?.getAttribute('src')).toBe(LOGO.src)
    expect(lockup?.lastElementChild).toHaveAccessibleName('mudah dan sedap!')
  })

  it('has no facts marquee and no leadership strip', () => {
    renderPage()
    expect(screen.queryByRole('list', { name: 'Bestari at a glance' })).not.toBeInTheDocument()
    expect(screen.queryByRole('region', { name: /leadership team/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Leading the way.' })).not.toBeInTheDocument()
  })

  it('shows HQ stats and the five certification marks', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 2, name: 'Where every pack is made.' })).toBeInTheDocument()
    expect(screen.getByText('67,465')).toBeInTheDocument()
    expect(screen.getByText('~10 acres')).toBeInTheDocument()
    expect(screen.getByText('planned new site')).toBeInTheDocument()
    expect(screen.queryByText(/Banting/)).not.toBeInTheDocument()
    expect(screen.getByText('of our products are certified Halal by JAKIM Malaysia')).toBeInTheDocument()
    const certifications = within(screen.getByRole('main')).getByRole('list', { name: 'Certifications' })
    expect(within(certifications).getAllByRole('img')).toHaveLength(5)
  })

  it('links on to investor relations and the shop', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /Listing, board & financials/ })).toHaveAttribute('href', ROUTES.investors)
    expect(screen.getByRole('link', { name: /Shop our products/ })).toHaveAttribute('href', ROUTES.shop)
  })

  it('swaps scroll-driven motion for static layouts when reduced motion is preferred', () => {
    stubReducedMotion()
    const { container } = renderPage()

    const journey = journeySection(container)
    expect(journey).toHaveClass('hist--static')
    expect(within(journey).getByRole('region', { name: /history timeline/i })).toHaveAttribute('tabindex', '0')
    expect(journey.style.height).toBe('')

    const statement = container.querySelector('.purpose .big')
    expect(statement?.querySelectorAll('.word.on')).toHaveLength(statement?.querySelectorAll('.word').length ?? -1)
  })
})
