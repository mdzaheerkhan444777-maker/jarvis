import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import SizeGuideModal from '../components/SizeGuideModal'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import Reveal from '../components/Reveal'
import { useStore } from '../context/StoreContext'
import { cn, formatINR, assetUrl } from '../lib/utils'

const ACCORDIONS = [
  {
    title: 'Details & Purity',
    body: 'Hand-finished in small batches. Every gold piece carries BIS hallmarking; diamonds above 0.30ct are accompanied by an independent laboratory certificate. Delivered with a VIONA certificate of authenticity.',
  },
  {
    title: 'Insured Shipping & Exchanges',
    body: 'Complimentary insured shipping across India on orders above ₹25,000 (dispatched within 24 hours, delivered in 2–4 business days). Enjoy a complimentary size exchange within 7 days of delivery.',
  },
  {
    title: 'Lifetime Atelier Care',
    body: 'Your VIONA piece includes lifetime complimentary ultrasonic cleaning, re-polishing, and transparent gold exchange/buyback against prevailing VIONA rates.',
  },
]

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProductById, products, productsLoading, addToCart, wishlist, toggleWishlist, setCartOpen } =
    useStore()
  const product = getProductById(id)

  const [size, setSize] = useState('2.6')
  const [qty, setQty] = useState(1)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [openAccordion, setOpenAccordion] = useState(0)
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })
  const [pincode, setPincode] = useState('')
  const [deliveryMsg, setDeliveryMsg] = useState(null)
  const [quickProduct, setQuickProduct] = useState(null)
  const imageRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (product) {
      setSize(product.sizes?.includes('2.6') ? '2.6' : product.sizes?.[0] || '2.6')
      setQty(1)
      setDeliveryMsg(null)
    }
  }, [id, product?.id])

  const related = useMemo(() => {
    if (!product) return []
    return products
      .filter((p) => p.id !== product.id)
      .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
      .slice(0, 4)
  }, [products, product])

  if (productsLoading && !product) {
    return (
      <div className="container-luxe grid gap-10 py-14 lg:grid-cols-2">
        <div className="skeleton aspect-square" />
        <div className="space-y-4 pt-6">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-10 w-3/4" />
          <div className="skeleton h-6 w-32" />
          <div className="skeleton h-28 w-full" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-luxe py-28 text-center">
        <h1 className="font-display text-4xl font-medium">This piece has found a new home.</h1>
        <p className="mt-3 text-sm font-light text-taupe">
          Explore our current collection of handcrafted bangles.
        </p>
        <Link to="/shop" className="btn-primary mt-7">
          Back to Collection
        </Link>
      </div>
    )
  }

  const wished = wishlist.includes(product.id)

  const handleMouseMove = (e) => {
    const rect = imageRef.current?.getBoundingClientRect()
    if (!rect) return
    setZoom({
      active: true,
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  const checkPincode = (e) => {
    e.preventDefault()
    if (!/^\d{6}$/.test(pincode.trim())) {
      setDeliveryMsg({ ok: false, text: 'Please enter a valid 6-digit Indian PIN code.' })
      return
    }
    const date = new Date(Date.now() + 3 * 86400000)
    const formatted = new Intl.DateTimeFormat('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    }).format(date)
    setDeliveryMsg({
      ok: true,
      text: `Insured delivery to ${pincode} by ${formatted}. Complimentary gift note included.`,
    })
  }

  const handleBuyNow = () => {
    addToCart(product, size, qty, false)
    setCartOpen(false)
    navigate('/checkout')
  }

  return (
    <div className="bg-ivory">
      <div className="container-luxe py-5">
        <nav className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-taupe">
          <Link to="/" className="hover:text-espresso">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-espresso">Bangles</Link>
          <span>/</span>
          <span className="text-espresso">{product.name}</span>
        </nav>
      </div>

      <section className="container-luxe grid gap-10 pb-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-32">
            <div
              ref={imageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
              className="relative aspect-square cursor-zoom-in overflow-hidden bg-cream"
            >
              <img
                src={assetUrl(product.image)}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300 ease-out"
                style={{
                  transform: zoom.active ? 'scale(1.65)' : 'scale(1)',
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                }}
              />
              {product.badge && (
                <span className="pointer-events-none absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wide2 backdrop-blur">
                  {product.badge}
                </span>
              )}
              <span className="pointer-events-none absolute bottom-4 right-4 bg-ivory/85 px-3 py-1 text-[10px] uppercase tracking-wider text-cocoa backdrop-blur sm:hidden">
                Tap sizes to order
              </span>
            </div>
            <div className="mt-4 hidden grid-cols-3 gap-4 sm:grid">
              <div className="border border-espresso/8 bg-cream/40 p-4 text-center">
                <ShieldCheck className="mx-auto h-5 w-5 text-gold" strokeWidth={1.4} />
                <p className="mt-2 text-[11px] font-medium uppercase tracking-wider">BIS Hallmarked</p>
              </div>
              <div className="border border-espresso/8 bg-cream/40 p-4 text-center">
                <Truck className="mx-auto h-5 w-5 text-gold" strokeWidth={1.4} />
                <p className="mt-2 text-[11px] font-medium uppercase tracking-wider">Insured Delivery</p>
              </div>
              <div className="border border-espresso/8 bg-cream/40 p-4 text-center">
                <RefreshCw className="mx-auto h-5 w-5 text-gold" strokeWidth={1.4} />
                <p className="mt-2 text-[11px] font-medium uppercase tracking-wider">Lifetime Care</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Link
            to="/shop"
            className="mb-5 inline-flex items-center gap-1.5 text-xs font-light text-taupe transition hover:text-espresso lg:hidden"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to collection
          </Link>

          <p className="eyebrow">{product.category}</p>
          <h1 className="mt-2.5 font-display text-4xl font-medium leading-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-1.5 font-display text-xl italic text-taupe">{product.subtitle}</p>

          <div className="mt-4 flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              <strong className="font-medium">{Number(product.rating).toFixed(1)}</strong>
              <span className="font-light text-taupe">· {product.reviews_count} patron reviews</span>
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-semibold">{formatINR(product.price)}</span>
            {product.compare_at_price && (
              <span className="text-base font-light text-taupe line-through">
                {formatINR(product.compare_at_price)}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs font-light text-taupe">
            MRP inclusive of all taxes · EMI available on checkout
          </p>

          <p className="mt-6 text-[15px] font-light leading-relaxed text-cocoa">
            {product.description}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 bg-cream/70 px-3.5 py-2 text-xs text-cocoa">
            <Check className="h-3.5 w-3.5 text-gold" /> {product.material}
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wide2">
                Select Bangle Size <span className="ml-1 text-gold-dark">({size})</span>
              </span>
              <button
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs text-taupe underline-offset-4 hover:text-espresso hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" /> Find my size
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {(product.sizes || ['2.4', '2.6', '2.8']).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    'relative flex h-12 min-w-[64px] items-center justify-center border px-4 text-sm transition-all duration-300',
                    size === s
                      ? 'border-espresso bg-espresso font-medium text-ivory'
                      : 'border-espresso/15 bg-white font-light hover:border-espresso/50'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs font-light text-taupe">
              {product.stock > 0 ? (
                product.stock <= 6 ? (
                  <span className="font-medium text-gold-dark">
                    Only {product.stock} handcrafted {product.stock === 1 ? 'piece' : 'pieces'} remaining
                  </span>
                ) : (
                  'In atelier stock · Ready to dispatch in 24 hours'
                )
              ) : (
                'Currently reserved · Contact concierge for made-to-order'
              )}
            </p>
          </div>

          <div className="mt-7 flex gap-3">
            <div className="flex items-center border border-espresso/15 bg-white">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-[52px] w-11 items-center justify-center hover:bg-cream"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-medium">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                className="flex h-[52px] w-11 items-center justify-center hover:bg-cream"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => addToCart(product, size, qty)}
              disabled={product.stock <= 0}
              className="btn-outline flex-1 !px-4"
            >
              Add to Bag
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={cn(
                'flex h-[52px] w-[52px] shrink-0 items-center justify-center border transition',
                wished
                  ? 'border-espresso bg-espresso text-champagne'
                  : 'border-espresso/15 hover:border-espresso'
              )}
            >
              <Heart className={cn('h-4 w-4', wished && 'fill-champagne')} />
            </button>
          </div>

          <button
            onClick={handleBuyNow}
            disabled={product.stock <= 0}
            className="btn-primary mt-3 w-full !py-4"
          >
            Buy Now — Express Checkout <ArrowRight className="h-4 w-4" />
          </button>

          <form onSubmit={checkPincode} className="mt-7 border border-espresso/10 bg-cream/40 p-4">
            <label className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wide2 text-cocoa">
              <MapPin className="h-3.5 w-3.5 text-gold" /> Check delivery estimate
            </label>
            <div className="mt-2.5 flex gap-2">
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit PIN code"
                inputMode="numeric"
                className="w-full border border-espresso/15 bg-white px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-espresso px-5 text-[11px] font-medium uppercase tracking-wider text-ivory transition hover:bg-gold-dark"
              >
                Check
              </button>
            </div>
            <AnimatePresence>
              {deliveryMsg && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={cn(
                    'pt-2.5 text-xs font-light leading-relaxed',
                    deliveryMsg.ok ? 'text-emerald-800' : 'text-rose-700'
                  )}
                >
                  {deliveryMsg.text}
                </motion.p>
              )}
            </AnimatePresence>
          </form>

          <div className="mt-7 divide-y divide-espresso/10 border-y border-espresso/10">
            {ACCORDIONS.map((acc, idx) => {
              const isOpen = openAccordion === idx
              return (
                <div key={acc.title}>
                  <button
                    onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between py-4 text-left text-[12px] font-medium uppercase tracking-wide2"
                  >
                    {acc.title}
                    <ChevronDown
                      className={cn('h-4 w-4 text-gold transition-transform duration-300', isOpen && 'rotate-180')}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm font-light leading-relaxed text-cocoa">{acc.body}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-espresso/8 bg-cream/40 py-16 lg:py-20">
          <div className="container-luxe">
            <Reveal className="flex items-end justify-between">
              <div>
                <p className="eyebrow">Complete Your Stack</p>
                <h2 className="mt-2 font-display text-3xl font-medium sm:text-4xl">Pairs beautifully with</h2>
              </div>
              <Link to="/shop" className="hidden text-xs font-medium uppercase tracking-wide2 text-gold-dark link-underline sm:block">
                View all
              </Link>
            </Reveal>
            <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-7">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} onQuickView={setQuickProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        selectedSize={size}
        onSelect={(s) => product.sizes?.includes(s) && setSize(s)}
      />
      <QuickViewModal
        product={quickProduct}
        open={Boolean(quickProduct)}
        onClose={() => setQuickProduct(null)}
      />
    </div>
  )
}
