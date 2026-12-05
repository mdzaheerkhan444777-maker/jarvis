import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  Gift,
  Mail,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { useBodyLock } from '../../components/Modal'
import { ORDER_STATUSES, STATUS_DOT, STATUS_STYLES, cn, formatDate, formatINR, formatTime, assetUrl } from '../../lib/utils'

const FULFILMENT_FLOW = ['Confirmed', 'Packed', 'Shipped', 'Delivered']

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useStore()
  const { notify } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const statusFilter = searchParams.get('status') || 'All'
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [updating, setUpdating] = useState(false)

  const selected = orders.find((o) => o.id === selectedId) || null
  useBodyLock(Boolean(selected))

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (statusFilter !== 'All' && o.status !== statusFilter) return false
      if (!query.trim()) return true
      const q = query.toLowerCase()
      return (
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.customer_email.toLowerCase().includes(q) ||
        o.shipping_address?.city?.toLowerCase().includes(q)
      )
    })
  }, [orders, statusFilter, query])

  const changeStatus = async (orderId, status) => {
    setUpdating(true)
    try {
      await updateOrderStatus(orderId, status)
      notify(`Status updated to ${status}`, 'success')
    } catch (err) {
      notify('Update failed', 'error', err.message)
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {['All', ...ORDER_STATUSES].map((s) => {
            const count = s === 'All' ? orders.length : orders.filter((o) => o.status === s).length
            return (
              <button
                key={s}
                onClick={() => {
                  const next = new URLSearchParams(searchParams)
                  if (s === 'All') next.delete('status')
                  else next.set('status', s)
                  setSearchParams(next, { replace: true })
                }}
                className={cn(
                  'shrink-0 border px-3.5 py-2 text-[11px] font-medium uppercase tracking-wider transition',
                  statusFilter === s
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-espresso/10 bg-white text-cocoa hover:border-espresso/30'
                )}
              >
                {s} <span className="ml-1 opacity-60">({count})</span>
              </button>
            )
          })}
        </div>

        <div className="relative md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order #, name, city…"
            className="w-full border border-espresso/12 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="border border-espresso/8 bg-white">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-gold" strokeWidth={1.3} />
            <p className="mt-3 font-display text-2xl">No matching orders</p>
            <p className="mt-1 text-sm font-light text-taupe">Try a different status or search term.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-espresso/8 bg-ivory/70 text-[10.5px] uppercase tracking-wide2 text-taupe">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Order</th>
                  <th className="px-5 py-3.5 font-medium">Customer</th>
                  <th className="px-5 py-3.5 font-medium">Pieces</th>
                  <th className="px-5 py-3.5 font-medium">Payment</th>
                  <th className="px-5 py-3.5 font-medium">Total</th>
                  <th className="px-5 py-3.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso/6">
                {filtered.map((o) => (
                  <tr
                    key={o.id}
                    onClick={() => setSelectedId(o.id)}
                    className="cursor-pointer transition hover:bg-ivory/70"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-espresso">{o.order_number}</p>
                      <p className="text-[11px] font-light text-taupe">
                        {formatDate(o.created_at)} · {formatTime(o.created_at)}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium">{o.customer_name}</p>
                      <p className="text-xs font-light text-taupe">
                        {o.shipping_address?.city}, {o.shipping_address?.pincode}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex -space-x-2">
                          {o.items.slice(0, 3).map((item, i) => (
                            <img
                              key={i}
                              src={assetUrl(item.image)}
                              alt={item.name}
                              className="h-9 w-9 rounded-full border-2 border-white object-cover"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-light text-taupe">
                          {o.items.reduce((s, i) => s + i.quantity, 0)} pc
                          {o.gift_wrap && <Gift className="ml-1 inline h-3 w-3 text-gold" />}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs font-light">{o.payment_method}</td>
                    <td className="px-5 py-4 font-medium">{formatINR(o.total)}</td>
                    <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={o.status}
                        disabled={updating}
                        onChange={(e) => changeStatus(o.id, e.target.value)}
                        className={cn(
                          'cursor-pointer border px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider focus:outline-none',
                          STATUS_STYLES[o.status]
                        )}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                className="fixed inset-0 z-[95]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div
                  className="absolute inset-0 bg-espresso/40 backdrop-blur-[3px]"
                  onClick={() => setSelectedId(null)}
                />
                <motion.aside
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 32 }}
                  className="absolute right-0 top-0 flex h-full w-full max-w-[520px] flex-col bg-ivory shadow-drawer"
                >
                  <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
                    <div>
                      <p className="text-[10px] uppercase tracking-wide2 text-taupe">
                        {formatDate(selected.created_at)} · {formatTime(selected.created_at)}
                      </p>
                      <h2 className="mt-0.5 font-display text-3xl font-medium">
                        {selected.order_number}
                      </h2>
                    </div>
                    <button
                      onClick={() => setSelectedId(null)}
                      className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-cream"
                      aria-label="Close"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 space-y-6 overflow-y-auto p-6">
                    <div className="border border-espresso/10 bg-white p-5">
                      <div className="flex items-center justify-between">
                        <p className="text-[11px] font-medium uppercase tracking-wide2 text-taupe">
                          Fulfilment Status
                        </p>
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-wider',
                            STATUS_STYLES[selected.status]
                          )}
                        >
                          <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[selected.status])} />
                          {selected.status}
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-4 gap-1.5">
                        {FULFILMENT_FLOW.map((s, i) => {
                          const currentIdx = FULFILMENT_FLOW.indexOf(
                            selected.status === 'Pending' ? 'Confirmed' : selected.status
                          )
                          const reached = i <= currentIdx && selected.status !== 'Cancelled'
                          return (
                            <button
                              key={s}
                              disabled={updating}
                              onClick={() => changeStatus(selected.id, s)}
                              className={cn(
                                'border py-2.5 text-[10px] font-medium uppercase tracking-wider transition',
                                selected.status === s
                                  ? 'border-espresso bg-espresso text-ivory'
                                  : reached
                                  ? 'border-gold/40 bg-gold/10 text-gold-dark'
                                  : 'border-espresso/10 bg-ivory text-taupe hover:border-espresso/30'
                              )}
                            >
                              {reached && <Check className="mx-auto mb-0.5 h-3 w-3" />}
                              {s}
                            </button>
                          )
                        })}
                      </div>
                      {selected.status !== 'Cancelled' ? (
                        <button
                          onClick={() => changeStatus(selected.id, 'Cancelled')}
                          disabled={updating}
                          className="mt-3 text-[11px] text-rose-600 underline underline-offset-2"
                        >
                          Cancel this order
                        </button>
                      ) : (
                        <button
                          onClick={() => changeStatus(selected.id, 'Confirmed')}
                          disabled={updating}
                          className="mt-3 text-[11px] text-gold-dark underline underline-offset-2"
                        >
                          Restore order to Confirmed
                        </button>
                      )}
                    </div>

                    <div className="border border-espresso/10 bg-white p-5">
                      <p className="text-[11px] font-medium uppercase tracking-wide2 text-taupe">
                        Pieces ({selected.items.length})
                      </p>
                      <div className="mt-4 space-y-4">
                        {selected.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-4">
                            <img src={assetUrl(item.image)} alt={item.name} className="h-16 w-14 bg-cream object-cover" />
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
                      <div className="mt-5 space-y-1.5 border-t border-espresso/8 pt-4 text-sm font-light">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>{formatINR(selected.subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{selected.shipping === 0 ? 'Complimentary' : formatINR(selected.shipping)}</span>
                        </div>
                        {selected.gift_wrap && (
                          <div className="flex justify-between text-gold-dark">
                            <span className="flex items-center gap-1.5">
                              <Gift className="h-3.5 w-3.5" /> Keepsake Gift Box
                            </span>
                            <span>{formatINR(500)}</span>
                          </div>
                        )}
                        <div className="flex justify-between border-t border-espresso/8 pt-2.5 text-base font-medium">
                          <span>Total</span>
                          <span>{formatINR(selected.total)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border border-espresso/10 bg-white p-5">
                      <p className="text-[11px] font-medium uppercase tracking-wide2 text-taupe">
                        Client & Delivery
                      </p>
                      <p className="mt-3 font-display text-xl font-medium">{selected.customer_name}</p>
                      <div className="mt-3 space-y-2.5 text-sm font-light text-cocoa">
                        <p className="flex items-center gap-2.5">
                          <Mail className="h-4 w-4 text-gold" /> {selected.customer_email}
                        </p>
                        {selected.customer_phone && (
                          <p className="flex items-center gap-2.5">
                            <Phone className="h-4 w-4 text-gold" /> {selected.customer_phone}
                          </p>
                        )}
                        <p className="flex items-start gap-2.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>
                            {selected.shipping_address?.line1}
                            {selected.shipping_address?.line2 && `, ${selected.shipping_address.line2}`}
                            <br />
                            {selected.shipping_address?.city}, {selected.shipping_address?.state}{' '}
                            {selected.shipping_address?.pincode}
                          </span>
                        </p>
                      </div>
                      <p className="mt-4 border-t border-espresso/8 pt-3 text-xs text-taupe">
                        Payment: <strong className="font-medium text-espresso">{selected.payment_method}</strong>
                      </p>
                    </div>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  )
}
