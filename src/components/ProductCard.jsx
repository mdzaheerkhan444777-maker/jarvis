import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, Plus, Star } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { cn, formatINR, assetUrl } from '../lib/utils'

export default function ProductCard({ product, onQuickView, index = 0 }) {
  const { wishlist, toggleWishlist, addToCart } = useStore()
  const wished = wishlist.includes(product.id)
  const soldOut = product.stock <= 0
  const lowStock = product.stock > 0 && product.stock <= 6
  const discount =
    product.compare_at_price && product.compare_at_price > product.price
      ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
      : 0

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-cream">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={assetUrl(product.image)}
            alt={product.name}
            loading="lazy"
            className={cn(
              'h-full w-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.06]',
              soldOut && 'opacity-60 grayscale-[30%]'
            )}
          />
        </Link>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {soldOut ? (
            <span className="bg-espresso px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-wide2 text-ivory">
              Reserved
            </span>
          ) : (
            product.badge && (
              <span className="bg-ivory/90 px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-wide2 text-espresso backdrop-blur">
                {product.badge}
              </span>
            )
          )}
          {discount > 0 && !soldOut && (
            <span className="bg-gold px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-wide2 text-white">
              Private {discount}% Off
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault()
            toggleWishlist(product.id)
          }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all duration-300 active:scale-90',
            wished
              ? 'bg-espresso text-champagne'
              : 'bg-ivory/85 text-espresso hover:bg-ivory'
          )}
        >
          <Heart className={cn('h-4 w-4', wished && 'fill-champagne')} strokeWidth={1.5} />
        </button>

        {!soldOut && (
          <>
            <div className="absolute inset-x-2.5 bottom-2.5 sm:hidden">
              <button
                onClick={() => onQuickView?.(product)}
                className="w-full bg-espresso/95 py-2.5 text-[10px] font-medium uppercase tracking-wide2 text-ivory backdrop-blur"
              >
                Select Size & Add
              </button>
            </div>
            <div className="absolute inset-x-3 bottom-3 hidden gap-2 transition-all duration-500 ease-luxe sm:flex sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
              <button
                onClick={() =>
                  addToCart(product, product.sizes?.includes('2.6') ? '2.6' : product.sizes?.[0])
                }
                className="flex flex-1 items-center justify-center gap-2 bg-espresso/95 py-3 text-[10.5px] font-medium uppercase tracking-wide2 text-ivory backdrop-blur transition hover:bg-gold-dark"
              >
                <Plus className="h-3.5 w-3.5" /> Quick Add
              </button>
              <button
                onClick={() => onQuickView?.(product)}
                className="bg-ivory/95 px-3.5 py-3 text-[10.5px] font-medium uppercase tracking-wide2 text-espresso backdrop-blur transition hover:bg-white"
              >
                Select Size
              </button>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] uppercase tracking-wide2 text-taupe">{product.category}</p>
          <span className="flex items-center gap-1 text-[11px] text-cocoa">
            <Star className="h-3 w-3 fill-gold text-gold" />
            {Number(product.rating).toFixed(1)}
            <span className="font-light text-taupe">({product.reviews_count})</span>
          </span>
        </div>
        <Link to={`/product/${product.id}`} className="mt-1.5">
          <h3 className="font-display text-[22px] font-medium leading-tight transition-colors group-hover:text-gold-dark">
            {product.name}
          </h3>
        </Link>
        <p className="mt-0.5 truncate text-xs font-light text-taupe">{product.material}</p>
        <div className="mt-2.5 flex items-baseline justify-between gap-2">
          <p className="flex items-baseline gap-2 text-sm font-medium">
            {formatINR(product.price)}
            {product.compare_at_price && (
              <span className="text-xs font-light text-taupe line-through">
                {formatINR(product.compare_at_price)}
              </span>
            )}
          </p>
          {lowStock && (
            <span className="text-[10px] font-medium uppercase tracking-wider text-gold-dark">
              Only {product.stock} left
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
