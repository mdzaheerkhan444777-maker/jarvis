import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import Logo from './Logo'
import SearchOverlay from './SearchOverlay'
import { useStore } from '../context/StoreContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useBodyLock } from './Modal'
import { cn } from '../lib/utils'

const NAV_LINKS = [
  { label: 'Shop All', to: '/shop' },
  { label: 'Signature Gold', to: '/shop?category=Signature+Gold' },
  { label: 'Fine Diamonds', to: '/shop?category=Fine+Diamonds' },
  { label: 'Bridal Heirloom', to: '/shop?category=Bridal+Heirloom' },
  { label: 'Our Atelier', to: '/#atelier' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const accountRef = useRef(null)

  const { count, setCartOpen, wishlist } = useStore()
  const { user, isAdmin, displayName, signOut } = useAuth()
  const { notify } = useToast()
  const location = useLocation()
  const navigate = useNavigate()

  useBodyLock(mobileOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setAccountOpen(false)
    setSearchOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const onClick = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) setAccountOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const handleNav = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault()
      const id = to.slice(2)
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
      setMobileOpen(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    notify('Signed out gracefully', 'info')
    navigate('/')
  }

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="bg-espresso text-ivory/85">
          <div className="container-luxe flex h-8 items-center justify-center text-center">
            <p className="flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.18em] sm:text-[10.5px]">
              <Sparkles className="h-3 w-3 text-champagne" />
              <span>Complimentary insured shipping across India · BIS Hallmarked Gold</span>
            </p>
          </div>
        </div>

        <div
          className={cn(
            'border-b transition-all duration-500 ease-luxe',
            scrolled
              ? 'glass border-espresso/8 shadow-soft'
              : 'border-transparent bg-ivory'
          )}
        >
          <div className="container-luxe relative flex h-[72px] items-center justify-between gap-4">
            <nav className="hidden flex-1 items-center gap-7 lg:flex">
              {NAV_LINKS.slice(0, 3).map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={(e) => handleNav(e, link.to)}
                  className="link-underline text-[11.5px] font-medium uppercase tracking-wide2 text-cocoa transition-colors hover:text-espresso"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              onClick={() => setMobileOpen(true)}
              className="-ml-1 flex h-10 w-10 items-center justify-center text-espresso lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2">
              <Logo compact={scrolled} />
            </div>

            <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
              <div className="mr-3 hidden items-center gap-7 xl:flex">
                {NAV_LINKS.slice(3).map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={(e) => handleNav(e, link.to)}
                    className="link-underline text-[11.5px] font-medium uppercase tracking-wide2 text-cocoa transition-colors hover:text-espresso"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <button
                onClick={() => setSearchOpen((s) => !s)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-espresso transition hover:bg-cream"
                aria-label="Search bangles"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>

              <Link
                to="/account?tab=wishlist"
                className="relative hidden h-10 w-10 items-center justify-center rounded-full text-espresso transition hover:bg-cream sm:flex"
                aria-label="Wishlist"
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                {wishlist.length > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-gold" />
                )}
              </Link>

              <div className="relative hidden sm:block" ref={accountRef}>
                <button
                  onClick={() =>
                    user ? setAccountOpen((o) => !o) : navigate('/login')
                  }
                  className="flex h-10 items-center gap-2 rounded-full px-2.5 text-espresso transition hover:bg-cream"
                  aria-label="Account"
                >
                  <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
                  {user && (
                    <span className="hidden max-w-[90px] truncate text-xs font-medium md:inline">
                      {displayName.split(' ')[0]}
                    </span>
                  )}
                </button>

                <AnimatePresence>
                  {user && accountOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 top-full mt-2 w-60 border border-espresso/10 bg-ivory p-2 shadow-luxe"
                    >
                      <div className="border-b border-espresso/8 px-3 py-2.5">
                        <p className="truncate text-sm font-medium">{displayName}</p>
                        <p className="truncate text-xs font-light text-taupe">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <Link
                          to="/account"
                          className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-cocoa transition hover:bg-cream"
                        >
                          <User className="h-4 w-4 text-gold" /> My Account
                        </Link>
                        <Link
                          to="/account?tab=orders"
                          className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-cocoa transition hover:bg-cream"
                        >
                          <Package className="h-4 w-4 text-gold" /> My Orders
                        </Link>
                        {isAdmin && (
                          <Link
                            to="/admin"
                            className="flex items-center gap-2.5 px-3 py-2 text-[13px] font-medium text-gold-dark transition hover:bg-cream"
                          >
                            <LayoutDashboard className="h-4 w-4" /> Admin Panel
                          </Link>
                        )}
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="flex w-full items-center gap-2.5 border-t border-espresso/8 px-3 py-2.5 text-left text-[13px] text-cocoa transition hover:bg-cream"
                      >
                        <LogOut className="h-4 w-4" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => setCartOpen(true)}
                className="relative flex h-10 items-center gap-2 rounded-full px-2.5 text-espresso transition hover:bg-cream"
                aria-label={`Shopping bag with ${count} items`}
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                <AnimatePresence mode="popLayout">
                  {count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-espresso px-1 text-[10px] font-medium text-ivory"
                    >
                      {count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[80] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative flex h-full w-[86%] max-w-sm flex-col bg-ivory p-6 shadow-luxe"
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-cream"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-10 flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i }}
                  >
                    <Link
                      to={link.to}
                      onClick={(e) => handleNav(e, link.to)}
                      className="border-b border-espresso/8 py-4 font-display text-2xl font-medium text-espresso"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto space-y-2 border-t border-espresso/10 pt-6">
                {user ? (
                  <>
                    <p className="text-xs uppercase tracking-wide2 text-taupe">
                      Signed in as {displayName}
                    </p>
                    <Link to="/account" className="flex items-center gap-3 py-2 text-sm">
                      <User className="h-4 w-4 text-gold" /> My Account & Orders
                    </Link>
                    <Link
                      to="/account?tab=wishlist"
                      className="flex items-center gap-3 py-2 text-sm"
                    >
                      <Heart className="h-4 w-4 text-gold" /> Wishlist ({wishlist.length})
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        className="flex items-center gap-3 py-2 text-sm font-medium text-gold-dark"
                      >
                        <LayoutDashboard className="h-4 w-4" /> Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="flex items-center gap-3 py-2 text-sm text-taupe"
                    >
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="btn-primary w-full">
                    Sign In / Create Account
                  </Link>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
