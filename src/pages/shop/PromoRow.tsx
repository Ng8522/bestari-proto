import { asset } from '../../content/site'

interface PromoRowProps {
  onAddPromo: () => void
}

/** Three equal cards under the hero: the new Mala flavour (adds to cart), curry bundles and bulk packs. */
export function PromoRow({ onAddPromo }: PromoRowProps) {
  return (
    <section className="promos" aria-label="Featured">
      <div className="wrap promos__grid">
        <article className="promo promo--green">
          <div className="promo__img">
            <img src={asset('p-flour-mala-520g.png')} alt="" />
          </div>
          <p className="eyebrow">New flavour · Mala</p>
          <h2 className="promo__title">Crispy, spicy, numbing. Sedap!</h2>
          <p>Multipurpose Crispy Frying Flour Mix in Mala. Eggless coating, made with Himalayan rock salt.</p>
          <button type="button" className="btn btn-saffron" onClick={onAddPromo}>
            Add Mala 520g to cart <span className="arr" aria-hidden="true">→</span>
          </button>
        </article>
        <a className="promo promo--gold" href="#bundles">
          <div className="promo__img">
            <img src={asset('p-curry-meat.png')} alt="" />
          </div>
          <p className="eyebrow">Bundles</p>
          <h2 className="promo__title">Curry night bundles</h2>
          <p>Chicken &amp; seafood curry premixes, paired and priced together.</p>
          <span className="promo__more">
            See bundles <span className="arr" aria-hidden="true">→</span>
          </span>
        </a>
        <a className="promo promo--light" href="#trade">
          <div className="promo__img">
            <img src={asset('p-chickenstock-1kg.png')} alt="" />
          </div>
          <p className="eyebrow">Trade</p>
          <h2 className="promo__title">Bulk for F&amp;B</h2>
          <p>1 KG packs for restaurants, caterers and resellers.</p>
          <span className="promo__more">
            Trade accounts <span className="arr" aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>
  )
}
