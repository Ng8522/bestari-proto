import { afterEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../../App'
import { distributorPath, ROUTES } from '../../content/site'
import { VIDEO_SERIES, type VideoSeriesId } from '../cooking-videos/data'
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

/** The first video of one series on the Cooking Videos page. */
function firstVideoOf(id: VideoSeriesId) {
  const series = VIDEO_SERIES.find((candidate) => candidate.id === id)
  if (!series) throw new Error(`No video series ${id}`)
  return series.videos[0]
}

/**
 * jsdom lays nothing out: give the card row the sizes it has on a screen 1000px wide (cards 300px wide, 900px
 * of the row hidden to the right) and a scroll position that can be set. Returns the stand-in for scrollBy.
 */
function sizeCardRow(row: HTMLElement) {
  Object.defineProperty(row, 'clientWidth', { configurable: true, value: 1000 })
  Object.defineProperty(row, 'scrollWidth', { configurable: true, value: 1900 })
  Object.defineProperty(row, 'scrollLeft', { configurable: true, writable: true, value: 0 })
  Object.defineProperty(row.firstElementChild, 'offsetWidth', { configurable: true, value: 300 })
  const scrollBy = vi.fn()
  row.scrollBy = scrollBy
  fireEvent.scroll(row)
  return scrollBy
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

  it('has five sections, each with a headline and a supporting message, as in the layout structure', () => {
    renderHome()
    const main = screen.getByRole('main')
    const sections = Array.from(main.children).filter((child) => child.tagName === 'SECTION')
    expect(sections.map((section) => section.id)).toEqual(['top', 'about', 'products', 'videos', 'listing'])
    expect(sections.map((section) => section.querySelector('h1, h2')?.textContent)).toEqual([
      'Your Kitchen Solution',
      'Mudah & sedap since 2004.',
      'Our Products',
      'Cook along with Bestari.',
      'Bestari Food Berhad is preparing for listing.',
    ])
    // No banner slider, news or careers any more.
    for (const gone of ['featured', 'latest', 'careers', 'catalogue']) expect(document.getElementById(gone)).toBeNull()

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

  it('shows a card for the first video of every series, then View more for all of them', () => {
    renderHome()
    const videos = screen.getByRole('region', { name: 'Cook along with Bestari.' })
    expect(within(videos).getByText('Cooking videos')).toHaveClass('support')
    const cards = within(within(videos).getByRole('list', { name: 'Cooking videos' })).getAllByRole('listitem')
    expect(cards).toHaveLength(VIDEO_SERIES.length + 1)
    VIDEO_SERIES.forEach((series, index) => {
      expect(within(cards[index]).getByRole('heading', { level: 3, name: series.videos[0].title })).toBeInTheDocument()
      expect(within(cards[index]).getByText(series.label)).toBeInTheDocument()
    })
    const viewMore = within(cards[VIDEO_SERIES.length]).getByRole('link', { name: /View more/ })
    expect(viewMore).toHaveAttribute('href', ROUTES.cookingVideos)
  })

  it('plays a video inside its card, one at a time, and asks nothing of YouTube’s player before that', async () => {
    const { user } = renderHome()
    const videos = screen.getByRole('region', { name: 'Cook along with Bestari.' })
    expect(document.querySelector('iframe')).toBeNull()
    // The pictures come from YouTube too: they wait until the visitor scrolls near them.
    const pictures = videos.querySelectorAll('img')
    expect(pictures).toHaveLength(VIDEO_SERIES.length)
    pictures.forEach((picture, index) => {
      expect(picture).toHaveAttribute('loading', 'lazy')
      expect(picture.getAttribute('src')).toContain(`i.ytimg.com/vi/${VIDEO_SERIES[index].videos[0].youtubeId}/`)
    })

    const curry = firstVideoOf('curry')
    await user.click(within(videos).getByRole('button', { name: `Play video: ${curry.title}` }))
    const player = within(videos).getByTitle(`Bestari video: ${curry.title}`)
    expect(player).toHaveAttribute('src', `https://www.youtube-nocookie.com/embed/${curry.youtubeId}?autoplay=1&rel=0`)
    expect(player.closest('li')).toHaveTextContent(curry.title)
    // The play button is gone: keyboard and screen reader users land on the player, which is named by its title.
    expect(player).toHaveFocus()

    const episode = firstVideoOf('resipi-bestari')
    await user.click(within(videos).getByRole('button', { name: `Play video: ${episode.title}` }))
    expect(videos.querySelectorAll('iframe')).toHaveLength(1)
    expect(within(videos).getByTitle(`Bestari video: ${episode.title}`)).toHaveFocus()
    // The first card is a picture with a play button again.
    expect(within(videos).getByRole('button', { name: `Play video: ${curry.title}` })).toBeInTheDocument()
  })

  it('moves the card row a screenful at a time with arrow buttons that stop at its ends', async () => {
    const { user } = renderHome()
    const videos = screen.getByRole('region', { name: 'Cook along with Bestari.' })
    const row = within(videos).getByRole('list', { name: 'Cooking videos' })
    const scrollBy = sizeCardRow(row)
    const previous = within(videos).getByRole('button', { name: 'Previous videos' })
    const next = within(videos).getByRole('button', { name: 'Next videos' })
    expect(previous).toHaveAttribute('aria-controls', row.id)
    expect(previous).toHaveAttribute('aria-disabled', 'true')
    expect(next).toHaveAttribute('aria-disabled', 'false')

    // Three 300px cards fit in 1000px: one press moves on by three.
    await user.click(next)
    expect(scrollBy).toHaveBeenLastCalledWith({ left: 900 })

    row.scrollLeft = 900
    fireEvent.scroll(row)
    expect(next).toHaveAttribute('aria-disabled', 'true')
    expect(previous).toHaveAttribute('aria-disabled', 'false')
    // At the end the button stays put for keyboard users, and does nothing.
    await user.click(next)
    expect(scrollBy).toHaveBeenCalledTimes(1)
    await user.click(previous)
    expect(scrollBy).toHaveBeenLastCalledWith({ left: -900 })
  })

  it('lets a mouse drag the card row without starting the video it was pressed on', () => {
    renderHome()
    const videos = screen.getByRole('region', { name: 'Cook along with Bestari.' })
    const row = within(videos).getByRole('list', { name: 'Cooking videos' })
    sizeCardRow(row)
    const first = firstVideoOf('how-to-use')
    const play = within(videos).getByRole('button', { name: `Play video: ${first.title}` })

    fireEvent.pointerDown(play, { pointerType: 'mouse', button: 0, clientX: 600 })
    fireEvent.pointerMove(play, { pointerType: 'mouse', clientX: 400 })
    expect(row.scrollLeft).toBe(200)
    fireEvent.pointerUp(play, { pointerType: 'mouse', clientX: 400 })
    // A mouse click counts its presses (detail 1); a keyboard's has none.
    fireEvent.click(play, { detail: 1 })
    expect(videos.querySelector('iframe')).toBeNull()

    // A press that hardly moves is still a click.
    fireEvent.pointerDown(play, { pointerType: 'mouse', button: 0, clientX: 600 })
    fireEvent.pointerMove(play, { pointerType: 'mouse', clientX: 598 })
    fireEvent.pointerUp(play, { pointerType: 'mouse', clientX: 598 })
    fireEvent.click(play, { detail: 1 })
    expect(within(videos).getByTitle(`Bestari video: ${first.title}`)).toBeInTheDocument()
    expect(row.scrollLeft).toBe(200)
  })

  it('still plays from the keyboard after a mouse drag ends outside the card row', () => {
    renderHome()
    const videos = screen.getByRole('region', { name: 'Cook along with Bestari.' })
    const row = within(videos).getByRole('list', { name: 'Cooking videos' })
    sizeCardRow(row)
    const curry = firstVideoOf('curry')
    const play = within(videos).getByRole('button', { name: `Play video: ${curry.title}` })

    fireEvent.pointerDown(play, { pointerType: 'mouse', button: 0, clientX: 600 })
    fireEvent.pointerMove(play, { pointerType: 'mouse', clientX: 300 })
    fireEvent.pointerLeave(row, { pointerType: 'mouse' })
    // Enter or Space on a button: a click with no mouse behind it (detail 0).
    fireEvent.click(play, { detail: 0 })
    expect(within(videos).getByTitle(`Bestari video: ${curry.title}`)).toBeInTheDocument()
  })

  it('shows only the settled listing figures and one way into Investor Relations', () => {
    renderHome()
    const listing = document.getElementById('listing') as HTMLElement
    expect(within(listing).getByText('133.32m shares')).toBeInTheDocument()
    expect(within(listing).getByText('450.0m shares')).toBeInTheDocument()
    expect(within(listing).getAllByText('Up to')).toHaveLength(2)
    expect(within(listing).queryByText('TBA')).toBeNull()
    expect(within(listing).getByRole('link', { name: /Go to Investor Relations/ })).toHaveAttribute('href', ROUTES.investors)
  })

  it('does not mention the IPO or the SC approval in the listing banner', () => {
    renderHome()
    const listing = document.getElementById('listing') as HTMLElement
    expect(within(listing).getByText('Proposed listing on the Main Market of Bursa Malaysia')).toBeInTheDocument()
    expect(listing.textContent).not.toMatch(/\bIPO\b|SC approved/i)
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
    expect(within(nav).getByRole('link', { name: 'Halal Policy' })).toHaveAttribute('href', ROUTES.halalPolicy)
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
