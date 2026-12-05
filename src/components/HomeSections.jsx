import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Gem,
  MapPin,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import Reveal from './Reveal'
import { formatINR, assetUrl, cn } from '../lib/utils'

const EASE = [0.22, 1, 0.36, 1]

function DiamondMark({ className = '' }) {
  return (
    <svg viewBox="0 0 12 12" className={cn('h-2.5 w-2.5 shrink-0 text-gold', className)} aria-hidden="true">
      <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="currentColor" />
    </svg>
  )
}

export function SectionHeading({ index, eyebrow, title, description, dark = false, align = 'left', action }) {
  return (
    <Reveal
      className={cn(
        'flex flex-col justify-between gap-6 md:flex-row md:items-end',
        align === 'center' && 'mx-auto max-w-2xl text-center md:flex-col md:items-center'
      )}
    >
      <div className={cn(align === 'center' && 'flex flex-col items-center')}>
        <p className={cn('flex items-center gap-3', dark ? 'eyebrow-light' : 'eyebrow')}>
          {index && <span className="font-display text-sm normal-case italic tracking-widest opacity-80">{index}</span>}
          {index && <span className={cn('h-px w-6', dark ? 'bg-champagne/50' : 'bg-gold/50')} />}
          {eyebrow}
        </p>
        <h2
          className={cn(
            'mt-4 font-display text-[40px] font-light leading-[1.04] tracking-[-0.01em] sm:text-5xl lg:text-[56px]',
            dark ? 'text-ivory' : 'text-espresso'
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-4 max-w-lg text-sm font-light leading-relaxed sm:text-[15px]',
              dark ? 'text-ivory/65' : 'text-taupe'
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  )
}

export function MaisonManifesto() {
  const assurances = [
    { icon: ShieldCheck, title: 'BIS Hallmarked', text: 'Certified 22K & 18K purity' },
    { icon: Gem, title: 'Ethically Sourced', text: 'Lab-certified natural diamonds' },
    { icon: Truck, title: 'Insured Delivery', text: 'Discreet, tamper-proof across India' },
    { icon: RefreshCw, title: 'Lifetime Care', text: 'Complimentary polish & exchange' },
  ]

  return (
    <section className="relative overflow-hidden bg-ivory pb-16 pt-20 lg:pb-20 lg:pt-28">
      <div className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 select-none whitespace-nowrap font-display text-[180px] leading-none text-espresso/[0.025] lg:text-[260px]">
        VIONA
      </div>
      <div className="container-luxe relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <DiamondMark className="mx-auto h-3 w-3" />
          <p className="mt-6 font-display text-[30px] font-light leading-[1.25] text-espresso sm:text-[38px] lg:text-[42px]">
            “A bangle is never merely worn. It is an heirloom{' '}
            <em className="text-gold-dark">written in advance</em> — for every wrist it will one day grace.”
          </p>
          <p className="mt-6 text-[10px] font-medium uppercase tracking-luxe text-taupe">
            The VIONA Maison Philosophy · Jaipur — Mumbai
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-espresso/10 pt-10 lg:grid-cols-4">
          {assurances.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.07}
              className={cn(
                'flex items-start gap-3.5',
                i > 0 && 'lg:border-l lg:border-espresso/10 lg:pl-8'
              )}
            >
              <item.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" strokeWidth={1.3} />
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wide2 text-espresso">{item.title}</p>
                <p className="mt-1 text-xs font-light text-taupe">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const UNIVERSES = [
  {
    numeral: 'I',
    title: 'Signature Gold',
    subtitle: 'Mirror-polished 22K kadas, sculpted for every day.',
    to: '/shop?category=Signature+Gold',
    image: '/images/hero.jpg',
    tag: 'The Everyday Icons',
  },
  {
    numeral: 'II',
    title: 'Fine Diamonds',
    subtitle: 'Micro-pavé lines that catch candlelight from across a room.',
    to: '/shop?category=Fine+Diamonds',
    image: '/images/products/celestine.jpg',
    tag: 'Brilliance, Set by Hand',
  },
  {
    numeral: 'III',
    title: 'Bridal Heirloom',
    subtitle: 'Uncut polki & meenakari kadas for your wedding morning.',
    to: '/shop?category=Bridal+Heirloom',
    image: '/images/editorial/bridal-editorial.jpg',
    tag: 'The Trousseau Edit',
  },
]

export function CollectionUniverses() {
  return (
    <section className="bg-ivory pb-20 pt-6 lg:pb-36 lg:pt-10">
      <div className="container-luxe">
        <SectionHeading
          index="01"
          eyebrow="The Universes"
          title={
            <>
              Three expressions of{' '}
              <em className="font-normal italic text-gold-dark">enduring grace.</em>
            </>
          }
          description="From a single sculptural kada to a bridal stack layered in jadau — begin with the universe that feels like you."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {UNIVERSES.map((u, i) => (
            <Reveal key={u.title} delay={i * 0.1} className={cn(i === 1 && 'lg:translate-y-12')}>
              <Link
                to={u.to}
                className="group relative block aspect-[4/5] overflow-hidden bg-obsidian"
              >
                <img
                  src={assetUrl(u.image)}
                  alt={u.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/90 via-noir/20 to-noir/15 transition-opacity duration-700 group-hover:from-noir/95" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                  <span className="font-display text-2xl font-light italic text-champagne">{u.numeral}</span>
                  <span className="border border-white/20 bg-noir/25 px-3 py-1 text-[9px] font-light uppercase tracking-wide2 text-ivory/90 backdrop-blur-md">
                    {u.tag}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="font-display text-3xl font-light text-ivory sm:text-[34px]">{u.title}</h3>
                  <p className="mt-2 max-w-[260px] text-[13px] font-light leading-relaxed text-ivory/70">
                    {u.subtitle}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                    <span className="text-[10.5px] font-medium uppercase tracking-wide2 text-champagne">
                      Explore the Universe
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-500 group-hover:bg-champagne group-hover:text-noir">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function MarqueeStrip() {
  const words = [
    'Hand-Chased 22K Gold',
    'BIS Hallmarked',
    'Heirloom Jadau Polki',
    'Micro-Pavé Diamonds',
    'Made Slowly in India',
  ]
  const loop = [...words, ...words, ...words, ...words]
  return (
    <div className="overflow-hidden border-y border-champagne/15 bg-noir py-5">
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {loop.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-display text-2xl font-light italic text-champagne/90 sm:px-12 sm:text-[28px]">
              {w}
            </span>
            <DiamondMark className="h-2 w-2 text-gold/70" />
          </span>
        ))}
      </div>
    </div>
  )
}

const RITUAL_STEPS = [
  {
    num: '01',
    title: 'The Single Ingot',
    hours: 'Hours 01 – 06',
    text: 'Responsibly sourced 22K gold is alloyed, poured as one continuous ingot, and hand-drawn into a seamless circle — no visible joins, no weak points.',
  },
  {
    num: '02',
    title: 'Chasing & Engraving',
    hours: 'Hours 07 – 20',
    text: 'Using century-old steel burins, third-generation karigars in Jaipur chase every vine and motif freehand, giving each kada a fingerprint no mould can repeat.',
  },
  {
    num: '03',
    title: 'Stone & Enamel Setting',
    hours: 'Hours 21 – 32',
    text: 'Natural VS-SI diamonds or uncut polki are seated under a loupe, one prong at a time. Meenakari enamel is kiln-fired in whisper-thin layers of colour.',
  },
  {
    num: '04',
    title: 'The Mirror Polish',
    hours: 'Hours 33 – 38',
    text: 'Edges are softened by hand until the bangle rests weightlessly on skin, then hallmarked, certified, and sealed inside our ivory-silk coffret.',
  },
]

export function CraftSection() {
  const [active, setActive] = useState(0)
  const step = RITUAL_STEPS[active]

  return (
    <section id="atelier" className="relative scroll-mt-20 overflow-hidden bg-noir py-20 text-ivory lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-gold/[0.06] blur-[130px]" />
      <div className="container-luxe relative">
        <SectionHeading
          dark
          index="03"
          eyebrow="Inside the Atelier · Savoir-Faire"
          title={
            <>
              Old-world hands.{' '}
              <em className="text-gold-gradient font-normal italic">A quieter kind of luxury.</em>
            </>
          }
          description="Thirty-eight hours from raw ingot to heirloom. Never rushed, never mass-moulded."
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:col-span-6">
            <div className="absolute -inset-3 border border-champagne/20 sm:-inset-4" />
            <div className="relative aspect-[4/3] overflow-hidden bg-obsidian">
              <img
                src={assetUrl('/images/craft.jpg')}
                alt="VIONA master goldsmith hand-engraving a gold bangle at the workbench"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/85 via-transparent to-transparent" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-luxe text-champagne">{step.hours}</p>
                    <p className="mt-1 font-display text-2xl font-light text-ivory sm:text-3xl">{step.title}</p>
                  </div>
                  <p className="font-display text-5xl font-light italic text-champagne/40">{step.num}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="divide-y divide-champagne/12 border-y border-champagne/12">
              {RITUAL_STEPS.map((item, i) => {
                const isActive = active === i
                return (
                  <div key={item.num}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={isActive}
                      className="group flex w-full items-center gap-5 py-5 text-left"
                    >
                      <span
                        className={cn(
                          'font-display text-lg italic transition-colors duration-300',
                          isActive ? 'text-champagne' : 'text-ivory/35 group-hover:text-champagne/70'
                        )}
                      >
                        {item.num}
                      </span>
                      <span
                        className={cn(
                          'flex-1 font-display text-2xl font-light transition-colors duration-300 sm:text-[28px]',
                          isActive ? 'text-ivory' : 'text-ivory/55 group-hover:text-ivory'
                        )}
                      >
                        {item.title}
                      </span>
                      <span className="hidden text-[10px] font-light uppercase tracking-wide2 text-ivory/40 sm:block">
                        {item.hours}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-11 pr-2">
                            <p className="max-w-lg text-sm font-light leading-relaxed text-ivory/65">
                              {item.text}
                            </p>
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{ duration: 0.8, ease: EASE }}
                              className="mt-5 h-px origin-left bg-gradient-to-r from-champagne via-champagne/40 to-transparent"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            <div className="mt-9 flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: '100%', label: 'Hand-finished' },
                  { value: '3rd Gen', label: 'Karigars' },
                  { value: '38 hrs', label: 'Per heirloom' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-3xl font-light text-champagne">{stat.value}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wide2 text-ivory/45">{stat.label}</p>
                  </div>
                ))}
              </div>
              <Link to="/shop?category=Heritage" className="btn-noir-outline group shrink-0">
                Heritage Pieces
                <ArrowRight className="h-4 w-4 text-champagne transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function BridalSpotlight({ product, onBookConsult }) {
  if (!product) return null
  const lowStock = product.stock > 0 && product.stock <= 6

  return (
    <section className="relative isolate overflow-hidden bg-garnet py-24 text-ivory lg:py-32">
      <img
        src={assetUrl('/images/editorial/bridal-editorial.jpg')}
        alt="VIONA bridal polki and meenakari bangles on maroon silk by candlelight"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-noir via-noir/80 to-noir/25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-noir/70 via-transparent to-noir/40" />

      <div className="container-luxe grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="max-w-xl lg:col-span-7">
          <p className="eyebrow-light flex items-center gap-3">
            <span className="font-display text-sm normal-case italic tracking-widest">04</span>
            <span className="h-px w-6 bg-champagne/50" />
            La Mariée · The Bridal Trousseau
          </p>
          <h2 className="mt-5 font-display text-[44px] font-light leading-[1.02] sm:text-6xl lg:text-[68px]">
            For mornings that become{' '}
            <em className="text-gold-gradient font-normal italic">family history.</em>
          </h2>
          <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-ivory/75">
            Uncut polki set in traditional jadau kundan, framed in rich 22-karat gold and royal
            meenakari. Crafted as a matched pair for your wedding morning — and every celebration
            your daughter will one day borrow them for.
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => onBookConsult?.('Bridal Trousseau')}
              className="btn-gold group"
            >
              Book a Bridal Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </button>
            <Link to={`/product/${product.id}`} className="btn-noir-outline group">
              Discover {product.name}
              <ArrowRight className="h-4 w-4 text-champagne transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-5 lg:justify-self-end">
          <Link
            to={`/product/${product.id}`}
            className="glass-noir group block w-full max-w-sm border border-champagne/25 p-5 shadow-noir transition-colors duration-500 hover:border-champagne/55"
          >
            <div className="flex items-center gap-5">
              <div className="h-24 w-24 shrink-0 overflow-hidden bg-obsidian">
                <img
                  src={assetUrl(product.image)}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[9.5px] uppercase tracking-luxe text-champagne">Featured Pair</p>
                <h3 className="mt-1.5 font-display text-2xl font-light text-ivory">{product.name}</h3>
                <p className="mt-1 text-xs font-light text-ivory/60">{product.material}</p>
              </div>
            </div>
            <div className="mt-5 flex items-end justify-between border-t border-champagne/15 pt-4">
              <div>
                <p className="font-display text-3xl font-normal text-ivory">{formatINR(product.price)}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wide2 text-ivory/50">
                  {lowStock ? `Only ${product.stock} pairs in the atelier` : 'The matched pair · Made to order'}
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-all duration-500 group-hover:bg-champagne group-hover:text-noir">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

const TESTIMONIALS = [
  {
    quote:
      'The Aurelia Kada feels like it was moulded to my wrist. Even the unboxing — ivory silk, a wax seal, a handwritten note — felt like a private salon visit.',
    name: 'Ananya Kapoor',
    city: 'New Delhi',
    piece: 'Aurelia Kada',
  },
  {
    quote:
      'I wore the Zohra Polki pair on my wedding morning, and my mother has already asked when she can borrow them. The jadau work is genuinely heirloom-grade.',
    name: 'Sana Merchant',
    city: 'Mumbai',
    piece: 'Zohra Polki Bangles',
  },
  {
    quote:
      'Ordered on Tuesday, delivered insured by Friday. Their concierge helped me choose size 2.4 over a video call, and the fit is absolutely perfect.',
    name: 'Divya Menon',
    city: 'Bengaluru',
    piece: 'Célestine Pavé',
  },
  {
    quote:
      'Understated from afar, extraordinary up close. I have worn my Mehr Enamel kada almost daily for six months and it still catches every light in the room.',
    name: 'Rhea Malhotra',
    city: 'Hyderabad',
    piece: 'Mehr Enamel Kada',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const current = TESTIMONIALS[index]

  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length)
    }, 6500)
    return () => clearInterval(timer)
  }, [paused, reduceMotion])

  const go = (dir) => {
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  return (
    <section
      className="relative overflow-hidden bg-ivory py-20 lg:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="container-luxe">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3">
              <span className="font-display text-sm normal-case italic tracking-widest">05</span>
              <span className="h-px w-6 bg-gold/50" />
              Letters from Our Patrons
            </p>
            <h2 className="mt-4 font-display text-[40px] font-light leading-[1.05] sm:text-5xl">
              Worn, loved,{' '}
              <em className="font-normal italic text-gold-dark">passed on.</em>
            </h2>
            <div className="mt-8 inline-flex items-center gap-4 border border-espresso/10 bg-white/60 px-5 py-4">
              <p className="font-display text-4xl font-medium text-espresso">4.9</p>
              <div>
                <div className="flex gap-0.5 text-gold">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-gold" />
                  ))}
                </div>
                <p className="mt-1 text-[11px] font-light text-taupe">From 500+ verified patrons</p>
              </div>
            </div>

            <div className="mt-9 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 text-espresso transition hover:border-espresso hover:bg-espresso hover:text-ivory"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/20 text-espresso transition hover:border-espresso hover:bg-espresso hover:text-ivory"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 font-display text-base italic text-taupe">
                0{index + 1} <span className="text-taupe/50">/ 0{TESTIMONIALS.length}</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative flex flex-col justify-between border-l border-espresso/10 pl-6 sm:pl-10 lg:col-span-8 lg:pl-16">
            <span className="pointer-events-none absolute -top-8 left-5 select-none font-display text-[130px] leading-none text-gold/20 sm:left-9 lg:left-14">
              “
            </span>
            <div className="relative min-h-[230px] sm:min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.name}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <p className="font-display text-[26px] font-light italic leading-[1.35] text-espresso sm:text-[32px] lg:text-[36px]">
                    “{current.quote}”
                  </p>
                  <footer className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <div>
                      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide2 text-espresso">
                        {current.name}
                        <BadgeCheck className="h-3.5 w-3.5 text-gold" />
                      </p>
                      <p className="mt-1 text-xs font-light text-taupe">
                        {current.city} · {current.piece}
                      </p>
                    </div>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex gap-2.5">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Read ${t.name}'s story`}
                  className={cn(
                    'h-[2px] transition-all duration-500',
                    i === index ? 'w-12 bg-gold' : 'w-6 bg-espresso/15 hover:bg-espresso/35'
                  )}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function ConciergeSection({ onBookConsult }) {
  return (
    <section className="bg-ivory pb-20 lg:pb-28">
      <div className="container-luxe">
        <Reveal className="relative grid overflow-hidden bg-noir text-ivory shadow-noir lg:grid-cols-12">
          <div className="relative min-h-[300px] overflow-hidden sm:min-h-[380px] lg:col-span-5 lg:min-h-[540px]">
            <img
              src={assetUrl('/images/editorial/salon-noir.jpg')}
              alt="VIONA gold and diamond bangles displayed on black velvet in the private salon"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1800ms] ease-luxe hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-noir/30" />
          </div>

          <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-16">
            <div className="pointer-events-none absolute right-8 top-8 hidden h-16 w-16 items-center justify-center rounded-full border border-champagne/20 sm:flex">
              <DiamondMark className="h-3 w-3 text-champagne" />
            </div>
            <p className="eyebrow-light flex items-center gap-3">
              <span className="font-display text-sm normal-case italic tracking-widest">06</span>
              <span className="h-px w-6 bg-champagne/50" />
              The Private Salon
            </p>
            <h2 className="mt-5 max-w-lg font-display text-[40px] font-light leading-[1.04] sm:text-5xl lg:text-[58px]">
              True luxury is{' '}
              <em className="text-gold-gradient font-normal italic">never rushed.</em>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] font-light leading-relaxed text-ivory/65">
              Pour a cup of saffron chai in our Kala Ghoda salon, or meet your stylist over video.
              Find your exact bangle size, layer your signature stack, and explore pieces reserved
              for private clients.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onBookConsult?.('Signature Gold Kadas')}
                className="btn-gold group"
              >
                Reserve Your Appointment
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <a
                href="https://wa.me/919833012345?text=Namaste%20VIONA%2C%20I%20would%20love%20styling%20advice%20for%20bangles."
                target="_blank"
                rel="noreferrer"
                className="btn-noir-outline"
              >
                <MessageCircle className="h-4 w-4 text-champagne" /> WhatsApp Concierge
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-champagne/15 pt-6 text-xs font-light text-ivory/50">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-champagne/80" /> Kala Ghoda, Fort, Mumbai 400001
              </span>
              <span>Mon – Sat · 11 AM – 7 PM IST</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
