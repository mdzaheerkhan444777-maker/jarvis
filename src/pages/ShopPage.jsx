import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import Reveal from '../components/Reveal'
import { useStore } from '../context/StoreContext'
import { CATEGORIES } from '../data/products'
import { cn } from '../lib/utils'

const SORT_OPTIONS = [
  { value: 'featured', label: 'Curated First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
]

export default function ShopPage() {
  const { products, productsLoading } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [sort, setSort] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(150000)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [quickProduct, setQuickProduct] = useState(null)

  const categoryParam = searchParams.get('category') || 'All'
  const searchQuery = searchParams.get('search') || ''
  const activeCategory = CATEGORIES.includes(categoryParam) ? categoryParam : 'All'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [categoryParam])

  const setCategory = (cat) => {
    const next = new URLSearchParams(searchParams)
    if (cat === 'All') next.delete('category')
    else next.set('category', cat)
    setSearchParams(next, { replace: true })
  }

  const clearSearch = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('search')
    setSearchParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    let list = [...products]
    if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      )
    }
    list = list.filter((p) => p.price <= maxPrice)

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      default:
        list.sort((a, b) => Number(b.is_featured) - Number(a.is_featured))
    }
    return list
  }, [products, activeCategory, searchQuery, maxPrice, sort])

  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden border-b border-espresso/8 bg-cream/50 py-16 lg:py-20">
        <div className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[140px] leading-none text-espresso/[0.025] lg:text-[200px]">
          VIONA
        </div>
        <div className="container-luxe relative text-center">
          <Reveal>
            <p className="eyebrow">The Maison Collection</p>
            <h1 className="mt-3 font-display text-5xl font-light tracking-[-0.01em] sm:text-6xl">
              {activeCategory === 'All' ? (
                <>All Bangles <em className="font-normal italic text-gold-dark">& Kadas</em></>
              ) : (
                activeCategory
              )}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-taupe">
              Sculptural gold kadas, articulated diamond lines and hand-engraved heirlooms — made to
              be worn alone or layered into your own signature stack.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-luxe py-10 lg:py-14">
        <div className="flex flex-col gap-5 border-b border-espresso/10 pb-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-light text-taupe">
              <span className="font-medium text-espresso">{filtered.length}</span>{' '}
              {filtered.length === 1 ? 'piece' : 'pieces'}
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="ml-3 inline-flex items-center gap-1.5 border border-gold/40 bg-gold/10 px-2.5 py-1 text-[11px] font-normal text-gold-dark"
                >
                  “{searchQuery}” <X className="h-3 w-3" />
                </button>
              )}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setFiltersOpen((f) => !f)}
                className={cn(
                  'inline-flex items-center gap-2 border px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider transition',
                  filtersOpen ? 'border-espresso bg-espresso text-ivory' : 'border-espresso/15 hover:border-espresso/40'
                )}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" /> Price
              </button>

              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none border border-espresso/15 bg-ivory py-2 pl-3.5 pr-9 text-[11px] font-medium uppercase tracking-wider focus:border-gold focus:outline-none"
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-taupe" />
              </div>
            </div>
          </div>

          {filtersOpen && (
            <div className="flex flex-wrap items-center gap-4 bg-cream/50 px-5 py-4">
              <span className="text-[11px] font-medium uppercase tracking-wide2">Max Price</span>
              <input
                type="range"
                min={30000}
                max={150000}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-48 accent-gold"
              />
              <span className="text-sm font-medium">₹{maxPrice.toLocaleString('en-IN')}</span>
              {maxPrice < 150000 && (
                <button
                  onClick={() => setMaxPrice(150000)}
                  className="text-xs text-gold-dark underline underline-offset-4"
                >
                  Reset
                </button>
              )}
            </div>
          )}

          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  'shrink-0 border px-4 py-2 text-[11px] font-medium uppercase tracking-wide2 transition-all duration-300',
                  activeCategory === cat
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-espresso/12 bg-white/60 text-cocoa hover:border-espresso/40'
                )}
              >
                {cat === 'All' ? 'All Pieces' : cat}
              </button>
            ))}
          </div>
        </div>

        {productsLoading ? (
          <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i}>
                <div className="skeleton aspect-[4/5]" />
                <div className="skeleton mt-4 h-4 w-2/3" />
                <div className="skeleton mt-2 h-3 w-1/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-24 text-center">
            <h3 className="font-display text-3xl font-medium">No pieces match this edit yet.</h3>
            <p className="mt-2 text-sm font-light text-taupe">
              Try clearing your filters to explore the complete VIONA collection.
            </p>
            <button
              onClick={() => {
                setMaxPrice(150000)
                setSearchParams({}, { replace: true })
              }}
              className="btn-primary mt-6"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                onQuickView={setQuickProduct}
              />
            ))}
          </div>
        )}
      </section>

      <QuickViewModal
        product={quickProduct}
        open={Boolean(quickProduct)}
        onClose={() => setQuickProduct(null)}
      />
    </div>
  )
}
