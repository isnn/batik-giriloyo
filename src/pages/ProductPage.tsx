import FilterPills from '../components/FilterPills'
import Footer from '../components/Footer'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import Seo from '../components/Seo'
import { getProducts } from '../content'
import { useContent } from '../lib/i18n'
import { useProductFilter } from '../lib/products'

export default function ProductPage() {
  const t = useContent()
  const { filter, setFilter, visible } = useProductFilter(getProducts())
  return (
    <>
      <Seo title={t.meta.productTitle} description={t.meta.productDesc} path="/product" />
      <Header active="collection" />
      <main className="bg-ivory py-12 lg:py-16">
        <div className="container-site">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">{t.collection.h2}</h1>
              <p className="mt-4 text-muted">{t.collection.desc}</p>
            </div>
            <FilterPills value={filter} onChange={setFilter} controls="product-grid" />
          </div>
          {visible.length === 0 ? (
            <p className="py-16 text-muted">{t.collection.empty}</p>
          ) : (
            <ul
              id="product-grid"
              aria-live="polite"
              className="mt-10 grid grid-cols-1 gap-5 min-[390px]:grid-cols-2 lg:grid-cols-4"
            >
              {visible.map((p, i) => (
                <li key={p.id}>
                  <ProductCard product={p} priority={i < 4} headingLevel={2} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer active="collection" />
    </>
  )
}
