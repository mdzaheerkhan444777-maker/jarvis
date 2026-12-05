import { Gift, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { useStore, GIFT_WRAP_PRICE } from '../context/StoreContext'
import { cn, formatINR, assetUrl } from '../lib/utils'

export default function OrderSummary({ editable = true }) {
  const {
    cart,
    updateQty,
    removeFromCart,
    subtotal,
    shipping,
    giftCharge,
    total,
    giftWrap,
    setGiftWrap,
  } = useStore()

  return (
    <aside className="border border-espresso/10 bg-cream/45 p-5 sm:p-6 lg:sticky lg:top-32">
      <h3 className="font-display text-2xl font-medium">Order Summary</h3>
      <p className="mt-0.5 text-xs font-light text-taupe">
        {cart.reduce((s, i) => s + i.quantity, 0)}{' '}
        {cart.reduce((s, i) => s + i.quantity, 0) === 1 ? 'piece' : 'pieces'} reserved for you
      </p>

      <div className="mt-5 max-h-[320px] space-y-4 overflow-y-auto pr-1">
        {cart.map((item) => (
          <div key={`${item.productId}-${item.size}`} className="flex gap-3.5">
            <div className="h-20 w-16 shrink-0 overflow-hidden bg-sand">
              <img src={assetUrl(item.image)} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="font-display text-base font-medium leading-tight">{item.name}</p>
                <p className="shrink-0 text-xs font-medium">{formatINR(item.price * item.quantity)}</p>
              </div>
              <p className="mt-0.5 text-[11px] font-light text-taupe">Size {item.size}</p>
              {editable ? (
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center border border-espresso/12 bg-white">
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.size, item.quantity - 1)}
                      className="flex h-6 w-6 items-center justify-center hover:bg-cream"
                      aria-label="Decrease"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-[11px] font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.size, item.quantity + 1)}
                      className="flex h-6 w-6 items-center justify-center hover:bg-cream"
                      aria-label="Increase"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId, item.size)}
                    className="p-1 text-taupe hover:text-rose-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <p className="mt-1 text-[11px] font-light text-taupe">Qty {item.quantity}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setGiftWrap(!giftWrap)}
        className={cn(
          'mt-5 flex w-full items-center gap-3 border px-3.5 py-3 text-left transition',
          giftWrap ? 'border-gold bg-gold/10' : 'border-espresso/10 bg-white/70 hover:border-gold/40'
        )}
      >
        <Gift className="h-4 w-4 shrink-0 text-gold" />
        <span className="flex-1">
          <span className="block text-xs font-medium">Signature Keepsake Gift Box</span>
          <span className="block text-[11px] font-light text-taupe">+{formatINR(GIFT_WRAP_PRICE)}</span>
        </span>
        <span
          className={cn(
            'flex h-4 w-4 items-center justify-center border text-[10px]',
            giftWrap ? 'border-gold bg-gold text-white' : 'border-espresso/25'
          )}
        >
          {giftWrap && '✓'}
        </span>
      </button>

      <div className="mt-5 space-y-2 border-t border-espresso/10 pt-4 text-sm font-light">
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
            <span>Gift Box</span>
            <span>{formatINR(giftCharge)}</span>
          </div>
        )}
        <div className="flex items-baseline justify-between border-t border-espresso/10 pt-3">
          <span className="text-[11px] font-medium uppercase tracking-wide2">Total (incl. GST)</span>
          <span className="font-display text-2xl font-semibold">{formatINR(total)}</span>
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-light text-taupe">
        <ShieldCheck className="h-3.5 w-3.5 text-gold" /> BIS Hallmarked · Certificate included
      </p>
    </aside>
  )
}
