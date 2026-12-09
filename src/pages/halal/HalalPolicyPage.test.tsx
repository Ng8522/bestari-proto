import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '../../App'
import { COMPANY, ROUTES } from '../../content/site'
import { COMMITMENTS, COMMITMENTS_SECTION, OBJECTIVES, OBJECTIVES_SECTION, POWDER_PHOTO, SCOPE } from './data'

function renderPage() {
  render(
    <MemoryRouter initialEntries={[ROUTES.halalPolicy]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Halal Policy page', () => {
  it('opens at /halal-policy with its title', () => {
    renderPage()

    expect(ROUTES.halalPolicy).toBe('/halal-policy')
    expect(document.title).toBe('Halal Policy | Bestari Food Berhad')
    expect(screen.getByRole('heading', { level: 1, name: 'Halal Policy' })).toBeInTheDocument()
  })

  it('is in the header and footer menus, where Sustainability used to be', () => {
    renderPage()

    const menuLinks = [
      within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Halal Policy' }),
      within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Halal policy' }),
    ]
    menuLinks.forEach((link) => expect(link).toHaveAttribute('href', ROUTES.halalPolicy))
    expect(screen.queryByRole('link', { name: 'Sustainability' })).not.toBeInTheDocument()
  })

  it('opens with the JAKIM statement, the Halal mark and three objectives', () => {
    renderPage()

    const statement = screen.getByRole('region', { name: OBJECTIVES_SECTION.title })
    expect(within(statement).getByText('certified Halal by JAKIM').tagName).toBe('STRONG')
    expect(within(statement).getByRole('img', { name: /^Halal Malaysia/ })).toBeInTheDocument()
    expect(OBJECTIVES).toHaveLength(3)
    expect(within(statement).getAllByRole('listitem').map((item) => item.textContent)).toEqual(
      OBJECTIVES.map((objective) => objective.text),
    )
  })

  it('numbers the six commitments in order, with no draft note', () => {
    renderPage()

    const section = screen.getByRole('region', { name: COMMITMENTS_SECTION.title })
    expect(COMMITMENTS).toHaveLength(6)
    expect(within(section).getAllByRole('listitem').map((item) => item.textContent)).toEqual(
      COMMITMENTS.map((commitment, index) => `${index + 1}${commitment.title}${commitment.text}`),
    )
    expect(within(section).queryByText(/draft/i)).not.toBeInTheDocument()
    expect(within(section).getByRole('img', { name: POWDER_PHOTO.alt })).toHaveAttribute('src', POWDER_PHOTO.src)
  })

  it('says who the policy covers, and offers the enquiry email', () => {
    renderPage()

    expect(screen.getByRole('heading', { level: 2, name: SCOPE.title })).toBeInTheDocument()
    expect(screen.getByText(SCOPE.text)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: new RegExp(`^Email ${COMPANY.email.label}`) })).toHaveAttribute(
      'href',
      COMPANY.email.href,
    )
  })
})
