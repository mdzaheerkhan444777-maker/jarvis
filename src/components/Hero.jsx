import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Gem, ShieldCheck, Sparkles } from 'lucide-react'
import { formatINR, assetUrl } from '../lib/utils'

const EASE = [0.22, 1, 0.36, 1]

const HERO_PILLARS = [
  { value: '22K & 18K', label: 'BIS Hallmarked Gold' },
  { value: 'Certified', label: 'Natural Diamonds' },
  { value: '3rd Gen.', label: 'Master Karigars' },
  { value: 'Lifetime', label: 'Atelier Care & Exchange' },
]

export default function Hero({ featuredProduct, onBookConsult }) {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '12%'])

  const item = featuredProduct || {
    id: 'aurelia-kada',
    name: 'Aurelia Kada',
    subtitle: '22K Hallmarked Gold',
    price: 48500,
    image: '/images/products/aurelia.jpg',
  }

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-noir text-ivory"
    >
      {/* Cinematic campaign backdrop */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-20 h-[115%] w-full">
        <motion.img
          initial={reduceMotion ? false : { scale: 1.1, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
          src={assetUrl('/images/editorial/hero-noir.jpg')}
          alt="VIONA stacked 22K gold and diamond bangles worn against black silk"
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_center] sm:object-[65%_center] lg:object-center"
        />
      </motion.div>

      {/* Directional lighting & film grain */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-noir via-noir/85 to-noir/15 lg:via-noir/65 lg:to-noir/5" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-noir via-noir/25 to-noir/45" />
      <div className="pointer-events-none absolute left-[8%] top-1/3 -z-10 h-[420px] w-[420px] rounded-full bg-gold/[0.07] blur-[140px]" />
      <div className="film-grain pointer-events-none absolute inset-0 -z-10 opacity-[0.05] mix-blend-screen" />

      {/* Vertical maison side-note */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 items-center gap-4 [writing-mode:vertical-rl] xl:flex">
        <span className="h-14 w-px bg-gradient-to-b from-transparent to-champagne/50" />
        <span className="text-[9.5px] font-light uppercase tracking-[0.42em] text-champagne/70">
          Haute Joaillerie · India
        </span>
        <span className="h-14 w-px bg-gradient-to-t from-transparent to-champagne/50" />
      </div>

      <div className="container-luxe relative flex flex-1 flex-col justify-center pb-12 pt-32 sm:pt-36 lg:pb-14 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="max-w-2xl lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="flex items-center gap-3.5"
            >
              <span className="h-px w-10 bg-champagne/70" />
              <span className="eyebrow-light">The Heirloom Edit · Handcrafted in India</span>
            </motion.div>

            <h1 className="mt-6 font-display text-[45px] font-light leading-[1.0] tracking-[-0.015em] min-[400px]:text-[52px] sm:text-[74px] lg:text-[86px] xl:text-[96px]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.25, ease: EASE }}
                  className="block"
                >
                  Sculpted in gold.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.38, ease: EASE }}
                  className="text-gold-gradient block font-normal italic"
                >
                  Worn as legacy.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
              className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ivory/75 sm:text-base"
            >
              Hand-finished 22K gold kadas and pavé diamond bangles, shaped slowly by third-generation
              karigars — made to move with you today, and outlive every trend.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link to="/shop" className="btn-gold group">
                Discover the Collection
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => onBookConsult?.('Signature Gold Kadas')}
                className="btn-noir-outline group"
              >
                Book a Private Viewing
                <ArrowUpRight className="h-4 w-4 text-champagne transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-light text-ivory/55"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-champagne" /> Certificate of authenticity with every piece
              </span>
              <span className="hidden h-3 w-px bg-champagne/25 sm:block" />
              <span className="inline-flex items-center gap-2">
                <Gem className="h-3.5 w-3.5 text-champagne" /> 7-day complimentary size exchange
              </span>
            </motion.div>
          </div>

          {/* Shoppable campaign piece */}
          <div className="hidden justify-end lg:col-span-5 lg:flex">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1, ease: EASE }}
            >
              <Link
                to={`/product/${item.id}`}
                className="glass-noir group flex w-[290px] items-center gap-4 border border-champagne/25 p-3.5 pr-5 shadow-noir transition-all duration-500 ease-luxe hover:-translate-y-1 hover:border-champagne/60"
              >
                <div className="h-[72px] w-[72px] shrink-0 overflow-hidden bg-obsidian">
                  <img
                    src={assetUrl(item.image)}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-luxe text-champagne">
                    <Sparkles className="h-2.5 w-2.5" /> In this campaign
                  </p>
                  <p className="mt-1 truncate font-display text-xl font-normal text-ivory">{item.name}</p>
                  <p className="mt-0.5 flex items-center justify-between text-xs font-light text-ivory/75">
                    {formatINR(item.price)}
                    <ArrowUpRight className="h-3.5 w-3.5 text-champagne transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Integrated maison trust bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.05 }}
        className="relative border-t border-champagne/15 bg-noir/45 backdrop-blur-md"
      >
        <div className="container-luxe grid grid-cols-2 gap-y-5 py-5 lg:grid-cols-4 lg:py-6">
          {HERO_PILLARS.map((pillar, i) => (
            <div
              key={pillar.label}
              className={
                i > 0
                  ? 'px-1 sm:px-4 lg:border-l lg:border-champagne/15 lg:px-8'
                  : 'pr-2 lg:px-0'
              }
            >
              <p className="font-display text-xl font-normal text-champagne sm:text-2xl">{pillar.value}</p>
              <p className="mt-0.5 text-[9.5px] font-light uppercase tracking-wide2 text-ivory/55 sm:text-[10px]">
                {pillar.label}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
