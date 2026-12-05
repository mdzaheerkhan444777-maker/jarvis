import { Link, useLocation, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Mail, Package } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { ORDER_STATUSES, STATUS_STYLES, cn, formatDate, formatINR, assetUrl } from '../lib/utils'

export default function OrderSuccessPage() {
  const { orderNumber } = useParams()
  const location = useLocation()
  const { orders } = useStore()

  const order =
    location.state?.order || orders.find((o) => o.order_number === orderNumber)

  if (!order) {
    return (
      <div className="container-luxe py-24 text-center">
        <Package className="mx-auto h-10 w-10 text-gold" strokeWidth={1.2} />
        <h1 className="mt-4 font-display text-4xl font-medium">Order {orderNumber}</h1>
        <p className="mt-2 text-sm font-light text-taupe">
          Sign in to view full tracking details for this order.
        </p>
        <Link to="/account?tab=orders" className="btn-primary mt-7">
          View My Orders <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  const eta = new Date(new Date(order.created_at).getTime() + 4 * 86400000)
  const flow = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered']
  const normalizedStatus = order.status === 'Pending' ? 'Confirmed' : order.status
  const activeIdx = Math.max(0, flow.indexOf(normalizedStatus) - (order.status === 'Pending' ? 1 : 0))

  return (
    <div className="bg-ivory py-14 lg:py-20">
      <div className="container-luxe max-w-3xl">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/30 bg-gold/10"
          >
            <svg viewBox="0 0 36 36" className="h-9 w-9">
              <motion.path
                d="M9 18.5 L15 24.5 L27 12"
                fill="none"
                stroke="#A8844B"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
              />
            </svg>
          </motion.div>

          <p className="eyebrow mt-6">Order {order.order_number}</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
            Thank you, {order.customer_name.split(' ')[0]}.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-[15px] font-light leading-relaxed text-cocoa">
            Your VIONA heirloom is now in the care of our atelier. We’ve sent confirmation details to{' '}
            <span className="font-medium">{order.customer_email}</span>.
          </p>
        </div>

        <div className="mt-10 border border-espresso/10 bg-white/70 p-6 shadow-soft sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-espresso/10 pb-5">
            <div>
              <p className="text-[10.5px] uppercase tracking-wide2 text-taupe">Estimated Delivery</p>
              <p className="mt-1 font-display text-2xl font-medium">
                {formatDate(eta, { weekday: 'long' })}
              </p>
            </div>
            <span
              className={cn(
                'inline-flex items-center gap-2 border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider',
                STATUS_STYLES[order.status]
              )}
            >
              <Check className="h-3.5 w-3.5" /> {order.status}
            </span>
          </div>

          <div className="py-7">
            <div className="relative flex justify-between">
              <div className="absolute left-4 right-4 top-4 h-px bg-espresso/10" />
              <motion.div
                className="absolute left-4 top-4 h-px bg-gold"
                initial={{ width: 0 }}
                animate={{ width: `calc((100% - 2rem) * ${Math.max(activeIdx, 1) / 4})` }}
                transition={{ duration: 1, delay: 0.4 }}
              />
              {['Confirmed', 'Packed', 'Shipped', 'Delivered'].map((label, i) => {
                const active = i <= Math.max(activeIdx, 0)
                return (
                  <div key={label} className="relative z-10 flex flex-col items-center">
                    <span
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-full border bg-white text-[11px]',
                        active ? 'border-gold bg-gold text-white' : 'border-espresso/15 text-taupe'
                      )}
                    >
                      {active ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <span
                      className={cn(
                        'mt-2 text-[10px] uppercase tracking-wider sm:text-[11px]',
                        active ? 'font-medium text-espresso' : 'text-taupe'
                      )}
                    >
                      {label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="space-y-4 border-t border-espresso/10 pt-6">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <img
                  src={assetUrl(item.image)}
                  alt={item.name}
                  className="h-16 w-14 bg-cream object-cover"
                />
                <div className="flex-1">
                  <p className="font-display text-lg font-medium leading-tight">{item.name}</p>
                  <p className="text-xs font-light text-taupe">
                    Size {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-medium">{formatINR(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 border-t border-espresso/10 pt-6 text-sm sm:grid-cols-2">
            <div>
              <p className="text-[10.5px] uppercase tracking-wide2 text-taupe">Shipping Address</p>
              <p className="mt-1.5 font-light leading-relaxed text-cocoa">
                {order.shipping_address?.line1}
                {order.shipping_address?.line2 && `, ${order.shipping_address.line2}`}
                <br />
                {order.shipping_address?.city}, {order.shipping_address?.state}{' '}
                {order.shipping_address?.pincode}
              </p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-wide2 text-taupe">Payment</p>
              <p className="mt-1.5 font-light text-cocoa">
                {order.payment_method} ·{' '}
                {order.payment_method === 'Cash on Delivery' ? 'Payable on delivery' : 'Paid'}
              </p>
              <p className="mt-2 flex items-center justify-between border-t border-espresso/8 pt-2 font-medium">
                Total <span className="font-display text-xl">{formatINR(order.total)}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/account?tab=orders" className="btn-primary">
            Track in My Account <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/shop" className="btn-outline">
            Continue Exploring
          </Link>
        </div>

        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs font-light text-taupe">
          <Mail className="h-3.5 w-3.5 text-gold" /> Need help with sizing? Our concierge replies within
          minutes at care@viona.in
        </p>
      </div>
    </div>
  )
}
