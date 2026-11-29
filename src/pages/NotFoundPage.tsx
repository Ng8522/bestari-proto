import { Link } from 'react-router'
import { PageHero } from '../components/PageHero'
import { useDocumentTitle } from '../components/routing'
import { ROUTES } from '../content/site'

export function NotFoundPage() {
  useDocumentTitle('Page not found')
  return (
    <>
      <PageHero titleId="not-found-title" title="Page not found." support="Error 404" />
      <div className="wrap page-lead">
        <p className="page-lead__text">This page doesn’t exist or has moved. Let’s get you back to something sedap.</p>
        <div className="page-lead__actions">
          <Link className="btn btn-brand" to={ROUTES.home}>
            Back to home <span className="arr" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </>
  )
}
