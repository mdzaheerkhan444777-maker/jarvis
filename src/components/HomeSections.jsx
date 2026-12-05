import { Link } from 'react-router-dom'
import { ArrowRight, Gem, RefreshCw, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import Reveal from './Reveal'
import { formatINR, assetUrl } from '../lib/utils'

export function TrustStrip() {
  const items = [
    { icon: ShieldCheck, title: 'BIS Hallmarked Gold', text: 'Certified 22K & 18K purity' },
    { icon: Gem, title: 'Ethically Sourced', text: 'Certified natural diamonds' },
    { icon: Truck, title: 'Insured Delivery', text: 'Discreet, tamper-proof packaging' },
    { icon: RefreshCw, title: 'Lifetime Care', text: 'Complimentary polish & exchange' },
  ]
  return (
    <section className="border-y border-espresso/8 bg-ivory">
      <div className="container-luxe grid grid-cols-2 gap-x-6 gap-y-8 py-9 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08} className="flex items-start gap-3.5 lg:justify-center">
            <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.4} />
            <div>
              <p className="text-[12px] font-medium uppercase tracking-wider text-espresso">
                {item.title}
              </p>
              <p className="mt-1 text-xs font-light text-taupe">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function MarqueeStrip() {
  const words = ['Hand-Chased', 'BIS Hallmarked 22K', 'Heirloom Polki', 'Micro-Pavé Diamonds', 'Made Slowly in India']
  const loop = [...words, ...words, ...words, ...words]
  return (
    <div className="overflow-hidden border-y border-espresso/10 bg-espresso py-3.5 text-ivory">
      <div className="flex w-max animate-marquee items-center">
        {loop.map((w, i) => (
          <span key={i} className="flex items-center text-[11px] font-light uppercase tracking-luxe">
            <span className="px-8">{w}</span>
            <Sparkles className="h-3 w-3 text-champagne" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function CraftSection() {
  return (
    <section id="atelier" className="scroll-mt-24 overflow-hidden bg-ivory py-20 lg:py-28">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden bg-cream">
            <img
              src={assetUrl('/images/craft.jpg')}
              alt="VIONA master goldsmith hand-finishing a gold bangle"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 hidden bg-espresso px-7 py-6 text-ivory shadow-luxe sm:block lg:-right-6">
            <p className="font-display text-4xl font-medium text-champagne">38+</p>
            <p className="mt-1 text-[10px] uppercase tracking-wide2 text-ivory/70">
              Hours of hand-finishing
              <br /> in every heirloom kada
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">Inside the Atelier</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.1] sm:text-5xl">
              Old-world hands.
              <br />
              <em className="font-normal italic text-gold-dark">A quieter kind of luxury.</em>
            </h2>
            <p className="mt-6 text-[15px] font-light leading-relaxed text-cocoa">
              Every VIONA bangle begins as a single ingot of responsibly sourced gold. In our Jaipur
              and Mumbai ateliers, third-generation karigars shape, engrave and polish each curve by
              hand — never rushed, never mass-moulded.
            </p>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-cocoa">
              The result is jewellery with soul: softly rounded edges that rest weightlessly on your
              wrist, and finishes that grow more beautiful with every year you wear them.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-espresso/10 pt-7">
              {[
                { value: '100%', label: 'Hand-finished' },
                { value: '3rd Gen', label: 'Master karigars' },
                { value: 'Lifetime', label: 'Atelier care' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-medium text-espresso">{stat.value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-taupe">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link to="/shop?category=Heritage" className="btn-outline mt-9 group">
              Discover Heritage Pieces
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function BridalSpotlight({ product }) {
  if (!product) return null
  return (
    <section className="bg-cream/70 py-20 lg:py-24">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <Reveal>
            <p className="eyebrow">The Bridal Trousseau</p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
              For the moments that become{' '}
              <em className="font-normal italic text-gold-dark">family history.</em>
            </h2>
            <p className="mt-5 text-[15px] font-light leading-relaxed text-cocoa">
              Uncut polki set in traditional jadau kundan, framed in rich 22-karat gold. Crafted as a
              matched pair to grace your wedding morning — and every celebration after.
            </p>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl font-semibold">{formatINR(product.price)}</span>
              <span className="text-xs uppercase tracking-wide2 text-taupe">The Matched Pair</span>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={`/product/${product.id}`} className="btn-primary group">
                Explore Zohra Polki
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/shop?category=Bridal+Heirloom" className="btn-outline">
                Book Bridal Consult
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal className="order-1 lg:order-2 lg:col-span-7" delay={0.1}>
          <Link to={`/product/${product.id}`} className="group block overflow-hidden bg-sand">
            <img
              src={assetUrl(product.image)}
              alt={product.name}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-105"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

const TESTIMONIALS = [
  {
    quote:
      'The Aurelia Kada feels like it was moulded to my wrist. Even the unboxing — ivory silk, wax seal, a handwritten note — felt like a private salon visit.',
    name: 'Ananya Kapoor',
    city: 'New Delhi · Aurelia Kada',
  },
  {
    quote:
      'I wore the Zohra Polki pair on my wedding day and now my mother wants a matching set. The craftsmanship is genuinely heirloom-grade.',
    name: 'Sana Merchant',
    city: 'Mumbai · Zohra Polki Bangles',
  },
  {
    quote:
      'Ordered on Tuesday, delivered insured by Friday. Their concierge helped me pick size 2.4 over WhatsApp and the fit is absolutely perfect.',
    name: 'Divya Menon',
    city: 'Bengaluru · Célestine Pavé',
  },
]

export function Testimonials() {
  return (
    <section className="bg-ivory py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Notes from Our Patrons</p>
          <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">
            Worn, loved, passed on.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              className="flex flex-col justify-between border border-espresso/8 bg-white/60 p-8 transition-shadow duration-500 hover:shadow-soft"
            >
              <div>
                <div className="flex gap-1 text-gold">
                  {[...Array(5)].map((_, s) => (
                    <Sparkles key={s} className="h-3.5 w-3.5" />
                  ))}
                </div>
                <p className="mt-5 font-display text-[22px] font-normal italic leading-snug text-espresso">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-8 border-t border-espresso/8 pt-4">
                <p className="text-xs font-medium uppercase tracking-wide2">{t.name}</p>
                <p className="mt-1 text-xs font-light text-taupe">{t.city}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
