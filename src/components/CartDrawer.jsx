import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Gift, Lock, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { useStore, FREE_SHIPPING_THRESHOLD, GIFT_WRAP_PRICE } from '../context/StoreContext'
import { useAuth } from '../context/AuthContext'
import { useBodyLock } from './Modal'
import { cn, formatINR, assetUrl } from '../lib/utils'

export default function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    updateQty,
    removeFromCart,
    subtotal,
    shipping,
    giftCharge,
    total,
    giftWrap,
    setGiftWrap,
    count,
  } = useStore()
  const { user } = useAuth()
  const navigate = useNavigate()

  useBodyLock(cartOpen)

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  const handleCheckout = () => {
    setCartOpen(false)
    navigate('/checkout')
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="fixed inset-0 z-[95]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-espresso/40 backdrop-blur-[4px]"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[460px] flex-col bg-ivory shadow-drawer"
            role="dialog"
            aria-label="Shopping bag"
          >
            <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <h2 className="font-display text-2xl font-medium">Your Bag</h2>
                <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-medium text-cocoa">
                  {count}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full transition hover:rotate-90 hover:bg-cream"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-cream">
                  <ShoppingBag className="h-8 w-8 text-gold" strokeWidth={1.2} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium">Your bag awaits</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-taupe">
                  Discover handcrafted bangles designed to become part of your everyday ritual.
                </p>
                <Link
                  to="/shop"
                  onClick={() => setCartOpen(false)}
                  className="btn-primary mt-7 w-full"
                >
                  Explore the Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="border-b border-espresso/8 bg-cream/50 px-6 py-3.5">
                  <div className="flex items-center gap-2 text-xs text-cocoa">
                    <Truck className="h-4 w-4 text-gold" />
                    {remaining > 0 ? (
                      <span className="font-light">
                        Add <strong className="font-medium">{formatINR(remaining)}</strong> more for
                        complimentary insured shipping
                      </span>
                    ) : (
                      <span className="font-medium text-gold-dark">
                        Complimentary insured shipping unlocked
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-espresso/10">
                    <motion.div
                      className="h-full rounded-full bg-gold"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={`${item.productId}-${item.size}`}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                        className="mb-5 flex gap-4 border-b border-espresso/8 pb-5 last:border-0"
                      >
                        <Link
                          to={`/product/${item.productId}`}
                          onClick={() => setCartOpen(false)}
                          className="h-24 w-20 shrink-0 overflow-hidden bg-cream"
                        >
                          <img
                            src={assetUrl(item.image)}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.productId}`}
                              onClick={() => setCartOpen(false)}
                              className="font-display text-lg font-medium leading-tight hover:text-gold-dark"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeFromCart(item.productId, item.size)}
                              className="p-1 text-taupe transition hover:text-rose-600"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs font-light text-taupe">Bangle size {item.size}</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center border border-espresso/15 bg-white">
                              <button
                                onClick={() =>
                                  updateQty(item.productId, item.size, item.quantity - 1)
                                }
                                className="flex h-7 w-7 items-center justify-center transition hover:bg-cream"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQty(item.productId, item.size, item.quantity + 1)
                                }
                                className="flex h-7 w-7 items-center justify-center transition hover:bg-cream"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-sm font-medium">
                              {formatINR(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  <button
                    onClick={() => setGiftWrap(!giftWrap)}
                    className={cn(
                      'mt-2 flex w-full items-center gap-3.5 border p-4 text-left transition-all duration-300',
                      giftWrap
                        ? 'border-gold bg-gold/8'
                        : 'border-espresso/12 bg-white/60 hover:border-gold/50'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition',
                        giftWrap ? 'bg-gold text-white' : 'bg-cream text-gold'
                      )}
                    >
                      <Gift className="h-4 w-4" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-medium">Signature Keepsake Gift Box</span>
                      <span className="block text-xs font-light text-taupe">
                        Silk-wrapped with a handwritten note · {formatINR(GIFT_WRAP_PRICE)}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'relative h-5 w-9 shrink-0 rounded-full transition-colors',
                        giftWrap ? 'bg-gold' : 'bg-espresso/15'
                      )}
                    >
                      <motion.span
                        className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow"
                        animate={{ left: giftWrap ? 18 : 2 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                      />
                    </span>
                  </button>
                </div>

                <div className="border-t border-espresso/10 bg-ivory px-6 pb-6 pt-4">
                  <div className="space-y-2 text-sm font-light">
                    <div className="flex justify-between text-cocoa">
                      <span>Subtotal</span>
                      <span>{formatINR(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-cocoa">
                      <span>Insured Shipping</span>
                      <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                    </div>
                    {giftWrap && (
                      <div className="flex justify-between text-cocoa">
                        <span>Keepsake Gift Box</span>
                        <span>{formatINR(giftCharge)}</span>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between border-t border-espresso/10 pt-3">
                      <span className="text-[11px] font-medium uppercase tracking-wide2">
                        Total <span className="ml-1 normal-case tracking-normal text-taupe">(incl. GST)</span>
                      </span>
                      <span className="font-display text-2xl font-semibold">{formatINR(total)}</span>
                    </div>
                  </div>

                  <button onClick={handleCheckout} className="btn-primary mt-4 w-full">
                    {user ? 'Proceed to Checkout' : 'Sign In & Checkout'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-light text-taupe">
                    <Lock className="h-3 w-3" /> Secure checkout · 7-day size exchange
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
