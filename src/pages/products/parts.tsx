import { Link } from 'react-router'
import { SmartLink } from '../../components/routing'
import { Ph } from '../../components/text'
import { distributorPath, ROUTES } from '../../content/site'
import { categoryLabel, choiceCount, coverPhoto, productPath } from './catalogue'
import type { ProductLine } from './data'

/** Grid of product cards, each linking to its product page. */
export function ProductGrid({ lines }: { lines: readonly ProductLine[] }) {
  return (
    <ul className="prod-grid">
      {lines.map((line) => (
        <ProductCard key={line.slug} line={line} />
      ))}
    </ul>
  )
}

function ProductCard({ line }: { line: ProductLine }) {
  const photo = coverPhoto(line)
  return (
    <li>
      <Link className="prod-card" to={productPath(line.slug)}>
        <div className="prod-card__media">{photo && <img src={photo.src} alt="" loading="lazy" />}</div>
        <div className="prod-card__body">
          <p className="prod-card__cat">{categoryLabel(line.category)}</p>
          <h3 className="prod-card__name">{line.name}</h3>
          <p className="prod-card__zh" lang="zh-Hans">
            {line.nameZh}
          </p>
          <p className="prod-card__count">
            {choiceCount(line)} <span aria-hidden="true">→</span>
          </p>
        </div>
      </Link>
    </li>
  )
}

/**
 * The brown bulk packs, for the products page and the home page's Our Products. Their photo, product list and
 * sizes are still to come from Bestari, so those are marked spaces; the link goes to who sells them now.
 */
export function BulkPacks() {
  return (
    <div className="bulk">
      <div className="bulk__photo" aria-hidden="true">
        [ brown bulk pack photo ]
      </div>
      <div className="bulk__text">
        <h3>Brown bulk packs</h3>
        <p>Larger commercial packs for restaurants, caterers and food manufacturers.</p>
        <p>
          <Ph>Products and pack sizes to be confirmed</Ph>
        </p>
        <Link className="btn btn-brand" to={distributorPath('food-service')}>
          Ask a food service distributor <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}

/** Where to buy: the online shop (opens in a new tab) and our distributors. */
export function BuyLinks() {
  return (
    <div className="prod-buy">
      <SmartLink className="btn btn-brand" href={ROUTES.shop}>
        Shop online <span className="arr" aria-hidden="true">→</span>
      </SmartLink>
      <Link className="btn btn-ghost" to={ROUTES.distributors}>
        Find our distributors
      </Link>
    </div>
  )
}
