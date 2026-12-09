import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../../App'
import { ROUTES, YOUTUBE_CHANNEL } from '../../content/site'
import { findProductLine, productPath } from '../products/catalogue'
import { VIDEO_SERIES } from './data'
import { embedUrl, formatDuration, seriesPath } from './videos'

const [HOW_TO, CURRY, , RESIPI] = VIDEO_SERIES
const ALL_VIDEOS = VIDEO_SERIES.flatMap((series) => series.videos)

function renderPage(path: string = ROUTES.cookingVideos) {
  const user = userEvent.setup()
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
  return { user }
}

const panel = () => screen.getByRole('tabpanel')
const player = () => within(panel()).queryByTitle(/^Bestari video:/)
/** The list's button for a video, found by its exact title ("Fried Chicken" is also part of longer ones). */
const playlistButton = (title: string) =>
  within(within(panel()).getByRole('list', { name: /videos$/ })).getByText(title).closest('button') as HTMLButtonElement

describe('Cooking videos page', () => {
  it('opens at the address the current site uses, with its title and brand hero', () => {
    renderPage()
    expect(ROUTES.cookingVideos).toBe('/cookingvideos')
    expect(document.title).toBe('Cooking Videos | Bestari Food Berhad')
    const hero = screen.getByRole('region', { name: 'Cook along with Bestari.' })
    expect(within(hero).getByRole('img', { name: 'mudah dan sedap!' })).toBeInTheDocument()
    expect(within(hero).queryAllByRole('link')).toHaveLength(0)
  })

  it.each([ROUTES.home, ROUTES.about])('is linked from the header and footer of %s', (path) => {
    renderPage(path)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Cooking Videos' })).toHaveAttribute('href', ROUTES.cookingVideos)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: 'Cooking videos' })).toHaveAttribute('href', ROUTES.cookingVideos)
  })

  it('has a tab per series and lists every video of the chosen one', async () => {
    const { user } = renderPage()
    expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual(VIDEO_SERIES.map((series) => series.label))
    for (const series of VIDEO_SERIES) {
      await user.click(screen.getByRole('tab', { name: series.label }))
      const list = within(panel()).getByRole('list', { name: `${series.label} videos` })
      expect(within(list).getAllByRole('button')).toHaveLength(series.videos.length)
    }
  })

  it('opens on the series named in the link', () => {
    renderPage(seriesPath('curry'))
    expect(screen.getByRole('tab', { name: CURRY.label })).toHaveAttribute('aria-selected', 'true')
  })

  it('loads nothing from the YouTube player until the visitor presses play', async () => {
    const { user } = renderPage()
    const [first] = HOW_TO.videos
    expect(document.querySelector('iframe')).toBeNull()

    await user.click(within(panel()).getByRole('button', { name: `Play video: ${first.title}` }))
    expect(player()).toHaveAttribute('src', `https://www.youtube-nocookie.com/embed/${first.youtubeId}?autoplay=1&rel=0`)
    // YouTube refuses to play in a page that sends it no referrer.
    expect(player()).toHaveAttribute('referrerpolicy', 'strict-origin-when-cross-origin')
    // The play button is gone: focus moves to the player's frame instead of falling back to the page.
    expect(within(panel()).getByRole('group', { name: `Video player: ${first.title}` })).toHaveFocus()
  })

  it('plays a video chosen from the list and marks it as the current one', async () => {
    const { user } = renderPage()
    const [first, second] = HOW_TO.videos
    expect(playlistButton(first.title)).toHaveAttribute('aria-current', 'true')

    await user.click(playlistButton(second.title))
    expect(player()).toHaveAttribute('src', embedUrl(second.youtubeId))
    expect(playlistButton(second.title)).toHaveAttribute('aria-current', 'true')
    expect(playlistButton(second.title)).toHaveFocus()
    expect(within(panel()).getByRole('heading', { level: 3, name: second.title })).toBeInTheDocument()
    expect(panel().querySelectorAll('[aria-current]')).toHaveLength(1)
  })

  it('stops the video when another series is opened', async () => {
    const { user } = renderPage()
    await user.click(playlistButton(HOW_TO.videos[1].title))
    expect(player()).not.toBeNull()

    await user.click(screen.getByRole('tab', { name: CURRY.label }))
    expect(document.querySelector('iframe')).toBeNull()
  })

  it('switches to the Bahasa Melayu version, and keeps that choice for the next video', async () => {
    const { user } = renderPage(seriesPath('resipi-bestari'))
    const [first, second] = RESIPI.videos
    const language = (name: string) =>
      within(within(panel()).getByRole('group', { name: 'Video language' })).getByRole('button', { name })
    expect(language('English')).toHaveAttribute('aria-pressed', 'true')

    // Not playing yet: only the choice changes.
    await user.click(language('Bahasa Melayu'))
    expect(language('Bahasa Melayu')).toHaveAttribute('aria-pressed', 'true')
    expect(player()).toBeNull()

    await user.click(within(panel()).getByRole('button', { name: `Play video: ${first.title}` }))
    expect(player()).toHaveAttribute('src', embedUrl(first.youtubeIdMs ?? ''))

    await user.click(playlistButton(second.title))
    expect(player()).toHaveAttribute('src', embedUrl(second.youtubeIdMs ?? ''))

    await user.click(language('English'))
    expect(player()).toHaveAttribute('src', embedUrl(second.youtubeId))
  })

  it('offers no language choice for a video published once', () => {
    renderPage()
    expect(HOW_TO.videos[0].youtubeIdMs).toBeUndefined()
    expect(within(panel()).queryByRole('group', { name: 'Video language' })).not.toBeInTheDocument()
  })

  it('links to the product a video cooks with, the YouTube channel and where to buy', () => {
    renderPage(seriesPath('curry'))
    const line = findProductLine('instant-curry-premix')
    expect(within(panel()).getByRole('link', { name: new RegExp(line?.name ?? '-') })).toHaveAttribute(
      'href',
      productPath('instant-curry-premix'),
    )
    const channel = within(panel()).getByRole('link', { name: /Bestari on YouTube/ })
    expect(channel).toHaveAttribute('href', YOUTUBE_CHANNEL)
    expect(channel).toHaveAttribute('target', '_blank')

    const main = screen.getByRole('main')
    expect(within(main).getByRole('link', { name: /Shop online/ })).toHaveAttribute('href', ROUTES.shop)
    expect(within(main).getByRole('link', { name: 'Find our distributors' })).toHaveAttribute('href', ROUTES.distributors)
  })
})

describe('Video data', () => {
  it('uses each YouTube video once, with a well-formed id', () => {
    const ids = ALL_VIDEOS.flatMap((video) => [video.youtubeId, ...(video.youtubeIdMs ? [video.youtubeIdMs] : [])])
    ids.forEach((id) => expect(id).toMatch(/^[\w-]{11}$/))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('only names products that are in the catalogue', () => {
    ALL_VIDEOS.forEach((video) => {
      if (video.productSlug) expect(findProductLine(video.productSlug), video.title).toBeDefined()
    })
  })

  it('lists the 30 #ResipiBestari episodes newest first', () => {
    expect(RESIPI.videos.map((video) => video.episode)).toEqual(Array.from({ length: 30 }, (_, index) => 30 - index))
  })
})

describe('formatDuration', () => {
  it.each([
    [39, '0:39'],
    [60, '1:00'],
    [164, '2:44'],
  ])('prints %i seconds as %s', (seconds, text) => {
    expect(formatDuration(seconds)).toBe(text)
  })
})
