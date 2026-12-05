import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Heart, Minus, Plus, Ruler, ShieldCheck, Star, Truck } from 'lucide-react'
import Modal from './Modal'
import SizeGuideModal from './SizeGuideModal'
import { useStore } from '../context/StoreContext'
import { cn, formatINR, assetUrl } from '../lib/utils'

export default function QuickViewModal({ product, open, onClose }) {
  const [size, setSize] = useState('2.6')
  const [qty, setQty] = useState(1)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const { addToCart, wishlist, toggleWishlist, setCartOpen } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (product) {
      setSize(product.sizes?.includes('2.6') ? '2.6' : product.sizes?.[0] || '2.6')
      setQty(1)
    }
  }, [product])

  if (!product) return null
  const wished = wishlist.includes(product.id)

  const handleBuyNow = () => {
    addToCart(product, size, qty, false)
    onClose()
    setCartOpen(false)
    navigate('/checkout')
  }

  return (
    <>
      <Modal open={open && !sizeGuideOpen} onClose={onClose} maxWidth="max-w-4xl">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square bg-cream md:aspect-auto md:h-full">
            <img
              src={assetUrl(product.image)}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wide2 backdrop-blur">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-col p-6 sm:p-8">
            <p className="eyebrow">{product.category}</p>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight sm:text-4xl">
              {product.name}
            </h2>
            <p className="mt-1 text-sm font-light italic text-taupe">{product.subtitle}</p>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1 text-xs">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                <span className="font-medium">{Number(product.rating).toFixed(1)}</span>
                <span className="font-light text-taupe">({product.reviews_count} reviews)</span>
              </div>
              <span className="text-espresso/20">·</span>
              <span className="text-xs font-light text-taupe">{product.material}</span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-3xl font-semibold">{formatINR(product.price)}</span>
              {product.compare_at_price && (
                <span className="text-sm font-light text-taupe line-through">
                  {formatINR(product.compare_at_price)}
                </span>
              )}
              <span className="text-[11px] font-light text-taupe">Incl. all taxes</span>
            </div>

            <p className="mt-4 line-clamp-3 text-sm font-light leading-relaxed text-cocoa">
              {product.description}
            </p>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wide2">
                  Bangle Size: <strong className="text-gold-dark">{size}</strong>
                </span>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="flex items-center gap-1.5 text-xs text-taupe underline-offset-4 hover:text-espresso hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" /> Size Guide
                </button>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(product.sizes || ['2.4', '2.6', '2.8']).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn(
                      'flex h-10 min-w-[52px] items-center justify-center border px-3 text-xs font-medium transition-all',
                      size === s
                        ? 'border-espresso bg-espresso text-ivory'
                        : 'border-espresso/15 bg-white hover:border-espresso/40'
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <div className="flex items-center border border-espresso/15 bg-white">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-12 w-10 items-center justify-center hover:bg-cream"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                  className="flex h-12 w-10 items-center justify-center hover:bg-cream"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                onClick={() => {
                  addToCart(product, size, qty)
                  onClose()
                }}
                disabled={product.stock <= 0}
                className="btn-outline flex-1 !px-4"
              >
                Add to Bag
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center border transition',
                  wished ? 'border-espresso bg-espresso text-champagne' : 'border-espresso/15 hover:border-espresso'
                )}
              >
                <Heart className={cn('h-4 w-4', wished && 'fill-champagne')} />
              </button>
            </div>

            <button
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
              className="btn-primary mt-3 w-full"
            >
              Buy Now <ArrowRight className="h-4 w-4" />
            </button>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-espresso/10 pt-4 text-[11px] font-light text-cocoa">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold" /> BIS Hallmarked
              </span>
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gold" /> Insured 2–4 day delivery
              </span>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-gold-dark link-underline self-start"
            >
              View full details <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </Modal>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        selectedSize={size}
        onSelect={(s) => {
          if (product.sizes?.includes(s)) setSize(s)
        }}
      />
    </>
  )
}
