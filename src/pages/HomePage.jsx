import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import ConciergeModal from '../components/ConciergeModal'
import Reveal from '../components/Reveal'
import {
  BridalSpotlight,
  CollectionUniverses,
  ConciergeSection,
  CraftSection,
  MaisonManifesto,
  MarqueeStrip,
  SectionHeading,
  Testimonials,
} from '../components/HomeSections'
import { useStore } from '../context/StoreContext'
import { cn } from '../lib/utils'

const HOME_TABS = ['Curated', 'Signature Gold', 'Fine Diamonds', 'Everyday Luxury']

export default function HomePage() {
  const { products, productsLoading } = useStore()
  const [activeTab, setActiveTab] = useState('Curated')
  const [quickProduct, setQuickProduct] = useState(null)
  const [concierge, setConcierge] = useState({ open: false, interest: 'Bridal Trousseau' })

  const openConcierge = (interest = 'Bridal Trousseau') => {
    setConcierge({ open: true, interest })
  }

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
    <div className="bg-ivory">
      <Hero featuredProduct={heroProduct} onBookConsult={openConcierge} />
      <MaisonManifesto />
      <CollectionUniverses />

      <section className="border-y border-espresso/[0.06] bg-cream/45 py-20 lg:py-28">
        <div className="container-luxe">
          <SectionHeading
            index="02"
            eyebrow="The High-Jewellery Edit"
            title={
              <>
                Objects of{' '}
                <em className="font-normal italic text-gold-dark">quiet desire.</em>
              </>
            }
            description="Small-batch kadas and bangles, hand-finished in our ateliers and ready to be layered into your own signature."
            action={
              <Link
                to="/shop"
                className="group hidden items-center gap-2.5 text-[11px] font-medium uppercase tracking-wide2 text-espresso md:inline-flex"
              >
                <span className="link-underline">View All Creations</span>
                <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
              </Link>
            }
          />

          <Reveal
            delay={0.08}
            className="no-scrollbar -mx-5 mt-10 flex gap-7 overflow-x-auto border-b border-espresso/10 px-5 sm:mx-0 sm:gap-10 sm:px-0"
            role="tablist"
            aria-label="Curated bangle categories"
          >
            {HOME_TABS.map((tab) => {
              const active = activeTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'relative shrink-0 pb-4 text-[11px] font-medium uppercase tracking-wide2 transition-colors duration-300',
                    active ? 'text-espresso' : 'text-taupe hover:text-espresso'
                  )}
                >
                  {tab === 'Curated' ? 'The Curated Edit' : tab}
                  {active && (
                    <motion.span
                      layoutId="home-edit-underline"
                      className="absolute inset-x-0 -bottom-px h-[2px] bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>
              )
            })}
          </Reveal>

          {productsLoading ? (
            <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-7">
              {[...Array(4)].map((_, i) => (
                <div key={i}>
                  <div className="skeleton aspect-[4/5]" />
                  <div className="skeleton mt-4 h-4 w-2/3" />
                  <div className="skeleton mt-2 h-3 w-1/3" />
                </div>
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="mt-12 border border-espresso/10 bg-ivory/70 py-16 text-center">
              <p className="font-display text-3xl font-light">New pieces are being finished for this edit.</p>
              <p className="mt-2 text-sm font-light text-taupe">
                Explore the complete maison collection in the meantime.
              </p>
              <Link to="/shop" className="btn-outline mt-6">
                Explore All Bangles
              </Link>
            </div>
          ) : (
            <motion.div
              layout
              className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={i}
                    onQuickView={setQuickProduct}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          <Reveal className="mt-14 flex justify-center">
            <Link to="/shop" className="btn-outline group">
              Explore the Complete Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <MarqueeStrip />
      <CraftSection />
      <BridalSpotlight product={bridalProduct} onBookConsult={openConcierge} />
      <Testimonials />
      <ConciergeSection onBookConsult={openConcierge} />

      <QuickViewModal
        product={quickProduct}
        open={Boolean(quickProduct)}
        onClose={() => setQuickProduct(null)}
      />
      <ConciergeModal
        open={concierge.open}
        defaultInterest={concierge.interest}
        onClose={() => setConcierge((prev) => ({ ...prev, open: false }))}
      />
    </div>
  )
}
