import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Check,
  ChevronDown,
  Heart,
  LayoutDashboard,
  Loader2,
  LogOut,
  Package,
  User,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import { useAuth } from '../context/AuthContext'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { ORDER_STATUSES, STATUS_DOT, STATUS_STYLES, cn, formatDate, formatINR, assetUrl } from '../lib/utils'

const TABS = [
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
]

export default function AccountPage() {
  const { user, loading, displayName, profile, isAdmin, updateProfile, signOut } = useAuth()
  const { orders, ordersLoading, products, wishlist } = useStore()
  const { notify } = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'orders'
  const [expandedOrder, setExpandedOrder] = useState(null)
  const [quickProduct, setQuickProduct] = useState(null)
  const [nameInput, setNameInput] = useState(profile?.full_name || '')
  const [phoneInput, setPhoneInput] = useState(profile?.phone || '')
  const [saving, setSaving] = useState(false)

  if (!loading && !user) {
    return <Navigate to={`/login?redirect=${encodeURIComponent('/account')}`} replace />
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-gold" />
      </div>
    )
  }

  const wishedProducts = products.filter((p) => wishlist.includes(p.id))

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile({ full_name: nameInput.trim(), phone: phoneInput.trim() })
      notify('Profile updated', 'success')
    } catch (err) {
      notify('Could not update profile', 'error', err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="bg-ivory pb-20">
      <section className="border-b border-espresso/8 bg-cream/50 py-12">
        <div className="container-luxe flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Private Client</p>
            <h1 className="mt-2 font-display text-4xl font-medium sm:text-5xl">
              Hello, {displayName.split(' ')[0]}.
            </h1>
            <p className="mt-2 text-sm font-light text-taupe">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {isAdmin && (
              <Link to="/admin" className="btn-gold !py-3">
                <LayoutDashboard className="h-4 w-4" /> Admin Panel
              </Link>
            )}
            <button onClick={signOut} className="btn-outline !py-3">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="container-luxe mt-10 grid items-start gap-10 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSearchParams({ tab: tab.id })}
                className={cn(
                  'flex shrink-0 items-center gap-3 border px-4 py-3.5 text-left text-[12px] font-medium uppercase tracking-wide2 transition-all',
                  activeTab === tab.id
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-espresso/10 bg-white/50 text-cocoa hover:border-espresso/30'
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                {tab.id === 'wishlist' && wishlist.length > 0 && (
                  <span className="ml-auto text-[11px] opacity-70">({wishlist.length})</span>
                )}
              </button>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'orders' && (
                <div>
                  <h2 className="font-display text-3xl font-medium">Order History</h2>
                  {ordersLoading ? (
                    <div className="skeleton mt-6 h-48 w-full" />
                  ) : orders.length === 0 ? (
                    <div className="mt-6 border border-espresso/10 bg-white/50 py-16 text-center">
                      <Package className="mx-auto h-8 w-8 text-gold" strokeWidth={1.3} />
                      <p className="mt-4 font-display text-2xl">No orders yet</p>
                      <p className="mt-1 text-sm font-light text-taupe">
                        Your future heirlooms will appear here with live tracking.
                      </p>
                      <Link to="/shop" className="btn-primary mt-6">Explore Bangles</Link>
                    </div>
                  ) : (
                    <div className="mt-6 space-y-4">
                      {orders.map((order) => {
                        const expanded = expandedOrder === order.id
                        const flow = ['Confirmed', 'Packed', 'Shipped', 'Delivered']
                        const stepIdx =
                          order.status === 'Cancelled'
                            ? -1
                            : flow.indexOf(order.status === 'Pending' ? 'Confirmed' : order.status)
                        return (
                          <div key={order.id} className="border border-espresso/10 bg-white/60">
                            <button
                              onClick={() => setExpandedOrder(expanded ? null : order.id)}
                              className="flex w-full flex-wrap items-center justify-between gap-4 p-5 text-left"
                            >
                              <div>
                                <div className="flex flex-wrap items-center gap-3">
                                  <span className="text-sm font-medium">{order.order_number}</span>
                                  <span
                                    className={cn(
                                      'inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider',
                                      STATUS_STYLES[order.status]
                                    )}
                                  >
                                    <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[order.status])} />
                                    {order.status}
                                  </span>
                                </div>
                                <p className="mt-1 text-xs font-light text-taupe">
                                  Placed {formatDate(order.created_at)} ·{' '}
                                  {order.items.reduce((s, i) => s + i.quantity, 0)} item(s)
                                </p>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="font-display text-xl font-semibold">
                                  {formatINR(order.total)}
                                </span>
                                <ChevronDown
                                  className={cn('h-4 w-4 text-gold transition-transform', expanded && 'rotate-180')}
                                />
                              </div>
                            </button>

                            <AnimatePresence initial={false}>
                              {expanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="border-t border-espresso/8 px-5 pb-6 pt-5">
                                    {stepIdx >= 0 && (
                                      <div className="mb-6 flex items-center">
                                        {flow.map((label, i) => (
                                          <div key={label} className="flex flex-1 items-center last:flex-none">
                                            <div className="flex flex-col items-center">
                                              <span
                                                className={cn(
                                                  'flex h-6 w-6 items-center justify-center rounded-full text-[10px]',
                                                  i <= stepIdx ? 'bg-gold text-white' : 'bg-cream text-taupe'
                                                )}
                                              >
                                                {i <= stepIdx ? <Check className="h-3 w-3" /> : i + 1}
                                              </span>
                                              <span className="mt-1.5 text-[10px] uppercase tracking-wider text-cocoa">
                                                {label}
                                              </span>
                                            </div>
                                            {i < flow.length - 1 && (
                                              <div
                                                className={cn(
                                                  'mx-1 mb-4 h-px flex-1',
                                                  i < stepIdx ? 'bg-gold' : 'bg-espresso/10'
                                                )}
                                              />
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    <div className="space-y-3">
                                      {order.items.map((item, idx) => (
                                        <Link
                                          key={idx}
                                          to={`/product/${item.productId}`}
                                          className="flex items-center gap-4 bg-ivory/70 p-3 transition hover:bg-cream/60"
                                        >
                                          <img src={assetUrl(item.image)} alt={item.name} className="h-14 w-14 object-cover" />
                                          <div className="flex-1">
                                            <p className="font-display text-lg font-medium">{item.name}</p>
                                            <p className="text-xs font-light text-taupe">
                                              Size {item.size} · Qty {item.quantity}
                                            </p>
                                          </div>
                                          <span className="text-sm font-medium">
                                            {formatINR(item.price * item.quantity)}
                                          </span>
                                        </Link>
                                      ))}
                                    </div>
                                    <p className="mt-4 text-xs font-light text-taupe">
                                      Delivering to: {order.shipping_address?.line1},{' '}
                                      {order.shipping_address?.city} {order.shipping_address?.pincode} ·{' '}
                                      {order.payment_method}
                                    </p>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'wishlist' && (
                <div>
                  <h2 className="font-display text-3xl font-medium">Saved Pieces</h2>
                  {wishedProducts.length === 0 ? (
                    <div className="mt-6 border border-espresso/10 bg-white/50 py-16 text-center">
                      <Heart className="mx-auto h-8 w-8 text-gold" strokeWidth={1.3} />
                      <p className="mt-4 font-display text-2xl">Your wishlist is waiting</p>
                      <p className="mt-1 text-sm font-light text-taupe">
                        Tap the heart on any bangle to save it here.
                      </p>
                      <Link to="/shop" className="btn-primary mt-6">Discover Bangles</Link>
                    </div>
                  ) : (
                    <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
                      {wishedProducts.map((p, i) => (
                        <ProductCard key={p.id} product={p} index={i} onQuickView={setQuickProduct} />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'profile' && (
                <form
                  onSubmit={handleSaveProfile}
                  className="max-w-lg border border-espresso/10 bg-white/50 p-6 sm:p-8"
                >
                  <h2 className="font-display text-3xl font-medium">Profile Details</h2>
                  <p className="mt-1 text-sm font-light text-taupe">
                    Used to pre-fill your delivery details at checkout.
                  </p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="label-luxe">Full Name</label>
                      <input
                        value={nameInput || profile?.full_name || ''}
                        onChange={(e) => setNameInput(e.target.value)}
                        className="input-luxe"
                        required
                      />
                    </div>
                    <div>
                      <label className="label-luxe">Email Address</label>
                      <input value={user.email} disabled className="input-luxe opacity-60" />
                    </div>
                    <div>
                      <label className="label-luxe">Mobile Number</label>
                      <input
                        value={phoneInput || profile?.phone || ''}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="input-luxe"
                      />
                    </div>
                    <button disabled={saving} className="btn-primary w-full">
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save Changes'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <QuickViewModal
        product={quickProduct}
        open={Boolean(quickProduct)}
        onClose={() => setQuickProduct(null)}
      />
    </div>
  )
}
