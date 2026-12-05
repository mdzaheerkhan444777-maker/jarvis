import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Gem,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Package,
  ShieldAlert,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react'
import AuthForm from '../../components/AuthForm'
import Logo from '../../components/Logo'
import { useAuth } from '../../context/AuthContext'
import { useStore } from '../../context/StoreContext'
import { isSupabaseConfigured } from '../../lib/supabase'
import { useBodyLock } from '../../components/Modal'
import { cn } from '../../lib/utils'

const NAV_ITEMS = [
  { to: '/admin', end: true, label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/products', label: 'Products', icon: Gem },
  { to: '/admin/customers', label: 'Customers', icon: Users },
]

const TITLES = {
  '/admin': 'Atelier Overview',
  '/admin/orders': 'Orders & Fulfilment',
  '/admin/products': 'Collection & Inventory',
  '/admin/customers': 'Client Book',
}

export default function AdminLayout() {
  const { user, loading, isAdmin, displayName, signOut } = useAuth()
  const { orders } = useStore()
  const [mobileNav, setMobileNav] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useBodyLock(mobileNav)

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ivory">
        <Loader2 className="h-7 w-7 animate-spin text-gold" />
        <p className="mt-4 text-xs uppercase tracking-luxe text-taupe">Opening the Atelier…</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-espresso text-ivory">
        <div className="container-luxe flex items-center justify-between py-6">
          <Logo dark />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide2 text-ivory/60 transition hover:text-ivory"
          >
            Back to Storefront <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="container-luxe grid items-center gap-12 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-[11px] uppercase tracking-luxe text-champagne">Private Access</p>
            <h1 className="mt-4 font-display text-5xl font-medium leading-[1.08] sm:text-6xl">
              The Atelier
              <br />
              <em className="font-normal italic text-champagne">Control Room.</em>
            </h1>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ivory/65">
              Manage live orders, update fulfilment status, curate your bangle collection, and watch
              your maison grow — all in real time with Supabase.
            </p>
            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-ivory/10 pt-8">
              {[
                { label: 'Live Sync', value: 'Realtime' },
                { label: 'Security', value: 'RLS Guarded' },
                { label: 'Region', value: 'Mumbai' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl text-champagne">{s.value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wide2 text-ivory/50">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-ivory p-6 text-espresso shadow-luxe sm:p-10">
            <AuthForm
              intent="admin"
              title="Admin Sign In"
              subtitle="Restricted to authorised VIONA atelier administrators."
              onSuccess={() => navigate('/admin', { replace: true })}
            />
          </div>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-5">
        <div className="max-w-md border border-espresso/10 bg-white p-8 text-center shadow-soft">
          <ShieldAlert className="mx-auto h-10 w-10 text-gold" strokeWidth={1.3} />
          <h1 className="mt-4 font-display text-3xl font-medium">Admin access required</h1>
          <p className="mt-3 text-sm font-light leading-relaxed text-taupe">
            You’re signed in as <strong className="font-medium text-espresso">{user.email}</strong>{' '}
            (customer). Sign out and use an atelier admin account to enter the control room.
          </p>
          <button
            onClick={signOut}
            className="btn-primary mt-6 w-full"
          >
            Switch to Admin Account
          </button>
          <Link to="/" className="mt-4 inline-block text-xs text-taupe underline underline-offset-4">
            Return to storefront
          </Link>
        </div>
      </div>
    )
  }

  const pendingCount = orders.filter((o) => ['Pending', 'Confirmed'].includes(o.status)).length
  const pageTitle = TITLES[location.pathname] || 'Atelier Admin'

  const SidebarContent = ({ onNavigate }) => (
    <div className="flex h-full flex-col bg-espresso text-ivory">
      <div className="flex items-center justify-between px-6 py-7">
        <Logo dark />
        {onNavigate && (
          <button onClick={onNavigate} className="p-1 text-ivory/70 lg:hidden" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="mx-6 border border-champagne/20 bg-ivory/5 px-3.5 py-2.5">
        <p className="text-[9.5px] uppercase tracking-luxe text-champagne">Atelier Console</p>
        <p className="mt-0.5 text-xs font-light text-ivory/70">Mumbai · Jaipur</p>
      </div>

      <nav className="mt-8 flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 px-4 py-3 text-[13px] transition-all duration-300',
                isActive
                  ? 'bg-champagne/15 font-medium text-champagne'
                  : 'font-light text-ivory/65 hover:bg-ivory/5 hover:text-ivory'
              )
            }
          >
            <item.icon className="h-[18px] w-[18px]" strokeWidth={1.5} />
            <span className="flex-1">{item.label}</span>
            {item.label === 'Orders' && pendingCount > 0 && (
              <span className="rounded-full bg-champagne px-2 py-0.5 text-[10px] font-medium text-espresso">
                {pendingCount}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-ivory/10 p-4">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 text-[13px] font-light text-ivory/70 transition hover:text-champagne"
        >
          <Package className="h-4 w-4" /> View Live Storefront
          <ArrowUpRight className="ml-auto h-3.5 w-3.5" />
        </Link>
        <div className="mt-3 flex items-center gap-3 px-3 py-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-champagne/20 font-display text-base text-champagne">
            {(displayName || 'A').charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">{displayName}</p>
            <p className="text-[10px] uppercase tracking-wider text-ivory/45">Administrator</p>
          </div>
          <button
            onClick={async () => {
              await signOut()
              navigate('/')
            }}
            className="p-2 text-ivory/50 transition hover:text-ivory"
            aria-label="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F6F3EE] text-espresso">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {mobileNav && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-espresso/50 backdrop-blur-sm" onClick={() => setMobileNav(false)} />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative h-full w-72"
            >
              <SidebarContent onNavigate={() => setMobileNav(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-espresso/8 bg-[#F6F3EE]/85 backdrop-blur-xl">
          <div className="flex h-[72px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileNav(true)}
                className="flex h-10 w-10 items-center justify-center border border-espresso/10 bg-white lg:hidden"
                aria-label="Open admin menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div>
                <h1 className="font-display text-2xl font-medium leading-none sm:text-[28px]">{pageTitle}</h1>
                <p className="mt-1 hidden text-[11px] font-light text-taupe sm:block">
                  {new Intl.DateTimeFormat('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  }).format(new Date())}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-medium text-emerald-800">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {isSupabaseConfigured ? 'Live · Supabase' : 'Local Mode'}
              </span>
              <Link
                to="/"
                className="hidden items-center gap-1.5 border border-espresso/15 bg-white px-4 py-2 text-[11px] font-medium uppercase tracking-wider transition hover:bg-espresso hover:text-ivory sm:inline-flex"
              >
                Storefront <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </header>

        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
