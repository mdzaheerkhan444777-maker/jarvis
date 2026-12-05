import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import Reveal from '../components/Reveal'
import {
  BridalSpotlight,
  CraftSection,
  MarqueeStrip,
  Testimonials,
  TrustStrip,
} from '../components/HomeSections'
import { useStore } from '../context/StoreContext'
import { cn } from '../lib/utils'

const HOME_TABS = ['Curated', 'Signature Gold', 'Fine Diamonds', 'Everyday Luxury']

export default function HomePage() {
  const { products, productsLoading } = useStore()
  const [activeTab, setActiveTab] = useState('Curated')
  const [quickProduct, setQuickProduct] = useState(null)

  const visibleProducts = useMemo(() => {
    if (activeTab === 'Curated') {
      const featured = products.filter((p) => p.is_featured)
      return (featured.length >= 4 ? featured : products).slice(0, 4)
    }
    return products.filter((p) => p.category === activeTab).slice(0, 4)
  }, [products, activeTab])

  const heroProduct = products.find((p) => p.id === 'aurelia-kada') || products[0]
  const bridalProduct = products.find((p) => p.id === 'zohra-polki')

  return (
    <>
      <Hero featuredProduct={heroProduct} />
      <TrustStrip />

      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-luxe">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">The VIONA Collection</p>
              <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
                Pieces to live in.
              </h2>
              <p className="mt-3 max-w-lg text-sm font-light leading-relaxed text-taupe sm:text-[15px]">
                From mirror-polished everyday kadas to micro-pavé diamonds — each bangle is finished
                by hand in small batches.
              </p>
            </div>
            <Link
              to="/shop"
              className="group inline-flex shrink-0 items-center gap-2 self-start text-[11.5px] font-medium uppercase tracking-wide2 text-espresso md:self-auto"
            >
              <span className="link-underline">View All Bangles</span>
              <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="mt-9 flex flex-wrap gap-2 border-b border-espresso/10 pb-5">
            {HOME_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  'px-4 py-2 text-[11px] font-medium uppercase tracking-wide2 transition-all duration-300',
                  activeTab === tab
                    ? 'bg-espresso text-ivory'
                    : 'bg-cream/70 text-cocoa hover:bg-cream'
                )}
              >
                {tab === 'Curated' ? 'Curated Edit' : tab}
              </button>
            ))}
          </Reveal>

          {productsLoading ? (
            <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-7">
              {[...Array(4)].map((_, i) => (
                <div key={i}>
                  <div className="skeleton aspect-square" />
                  <div className="skeleton mt-4 h-4 w-2/3" />
                  <div className="skeleton mt-2 h-3 w-1/3" />
                </div>
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="mt-12 border border-espresso/10 bg-cream/40 py-14 text-center">
              <p className="font-display text-2xl">New pieces arriving shortly in this edit.</p>
              <Link to="/shop" className="btn-outline mt-5">
                Explore All Bangles
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
              {visibleProducts.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onQuickView={setQuickProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <MarqueeStrip />
      <CraftSection />
      <BridalSpotlight product={bridalProduct} />
      <Testimonials />

      <QuickViewModal
        product={quickProduct}
        open={Boolean(quickProduct)}
        onClose={() => setQuickProduct(null)}
      />
    </>
  )
}
