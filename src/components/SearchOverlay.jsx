import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, assetUrl } from '../lib/utils'

const POPULAR = ['22K Gold Kada', 'Diamond Bangle', 'Polki Bridal', 'Pearl Cuff', 'Stacking']

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const { products } = useStore()

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80)
    } else {
      setQuery('')
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    if (!query.trim()) return products.filter((p) => p.is_featured).slice(0, 4)
    const q = query.toLowerCase()
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 5)
  }, [query, products])

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-x-0 top-full z-30 h-[100dvh] bg-noir/45 backdrop-blur-[3px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full z-40 border-b border-espresso/10 bg-ivory shadow-luxe"
          >
            <div className="container-luxe py-7">
              <div className="mx-auto max-w-3xl">
                <div className="flex items-center gap-3 border-b border-espresso/20 pb-3">
                  <Search className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search bangles, kadas, diamonds, polki…"
                    className="w-full bg-transparent font-display text-2xl font-medium text-espresso placeholder:font-light placeholder:text-taupe/60 focus:outline-none"
                  />
                  <button
                    onClick={onClose}
                    className="p-1 text-taupe transition hover:text-espresso"
                    aria-label="Close search"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {!query && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-[11px] uppercase tracking-wide2 text-taupe">
                      Popular:
                    </span>
                    {POPULAR.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term.split(' ')[0])}
                        className="border border-espresso/10 bg-white/60 px-3 py-1 text-xs text-cocoa transition hover:border-gold hover:text-gold-dark"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-5">
                  <p className="mb-3 text-[10.5px] uppercase tracking-wide2 text-taupe">
                    {query ? `${results.length} matching pieces` : 'Curated for you'}
                  </p>
                  {results.length === 0 ? (
                    <p className="py-4 text-sm font-light text-taupe">
                      No pieces match “{query}”. Try “gold”, “diamond” or “kada”.
                    </p>
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      {results.map((p) => (
                        <Link
                          key={p.id}
                          to={`/product/${p.id}`}
                          onClick={onClose}
                          className="group flex items-center gap-4 p-2 transition hover:bg-cream/70"
                        >
                          <div className="h-16 w-16 shrink-0 overflow-hidden bg-cream">
                            <img
                              src={assetUrl(p.image)}
                              alt={p.name}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-lg font-medium leading-tight">
                              {p.name}
                            </p>
                            <p className="truncate text-xs font-light text-taupe">{p.material}</p>
                            <p className="mt-0.5 text-xs font-medium">{formatINR(p.price)}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 -translate-x-1 text-gold opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  )}
                  {query && results.length > 0 && (
                    <Link
                      to={`/shop?search=${encodeURIComponent(query)}`}
                      onClick={onClose}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wide2 text-gold-dark link-underline"
                    >
                      View all results <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
