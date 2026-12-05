import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react'
import { formatINR, assetUrl } from '../lib/utils'

export default function Hero({ featuredProduct }) {
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 600], [0, 45])

  const item = featuredProduct || {
    id: 'aurelia-kada',
    name: 'Aurelia Kada',
    subtitle: '22K Hallmarked Gold',
    price: 48500,
    image: '/images/products/aurelia.jpg',
  }

  return (
    <section className="relative overflow-hidden bg-cream/60">
      <div className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-champagne/20 blur-[120px]" />
      <div className="container-luxe relative grid items-center gap-10 py-12 lg:min-h-[calc(100dvh-104px)] lg:grid-cols-12 lg:gap-8 lg:py-14">
        <div className="relative z-10 lg:col-span-6 lg:pr-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 border border-gold/25 bg-ivory/70 px-4 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="text-[10.5px] font-medium uppercase tracking-luxe text-gold-dark">
              The Heirloom Edit · Handcrafted in India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-[52px] font-medium leading-[1.02] tracking-[-0.01em] text-espresso sm:text-[68px] lg:text-[82px]"
          >
            Grace, cast
            <br />
            in <em className="font-normal italic text-gold-dark">pure gold.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-cocoa sm:text-base"
          >
            Hand-finished 22K gold kadas and diamond bangles — sculpted slowly in our ateliers to
            move with you today, and be cherished for generations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/shop" className="btn-primary group">
              Shop the Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/shop?category=Bridal+Heirloom"
              className="group inline-flex items-center gap-2 px-2 py-3 text-[12px] font-medium uppercase tracking-wide2 text-espresso"
            >
              <span className="link-underline">Explore Bridal</span>
              <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-6 border-t border-espresso/10 pt-6"
          >
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
                <span className="ml-1.5 text-sm font-medium">4.9 / 5</span>
              </div>
              <p className="mt-1 text-xs font-light text-taupe">Loved by 500+ VIONA patrons</p>
            </div>
            <div className="h-8 w-px bg-espresso/10" />
            <div>
              <p className="text-sm font-medium tracking-wide">BIS Hallmarked</p>
              <p className="mt-1 text-xs font-light text-taupe">22K & 18K certified purity</p>
            </div>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, clipPath: 'inset(8% 8% 8% 8%)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[560px] overflow-hidden bg-sand shadow-luxe"
          >
            <motion.img
              style={{ y: imageY, scale: 1.08 }}
              src={assetUrl('/images/hero.jpg')}
              alt="Stacked 22K gold and diamond VIONA bangles on wrist"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-2 left-2 sm:-left-4 lg:bottom-8 lg:-left-8"
          >
            <Link
              to={`/product/${item.id}`}
              className="glass group flex items-center gap-4 border border-white/60 p-3 pr-5 shadow-luxe transition-transform duration-500 hover:-translate-y-1"
            >
              <img
                src={assetUrl(item.image)}
                alt={item.name}
                className="h-16 w-16 object-cover"
              />
              <div>
                <p className="text-[9.5px] uppercase tracking-wide2 text-gold-dark">Worn in frame</p>
                <p className="font-display text-lg font-medium leading-tight">{item.name}</p>
                <p className="mt-0.5 flex items-center gap-2 text-xs font-medium">
                  {formatINR(item.price)}
                  <span className="inline-flex items-center gap-0.5 text-[10px] uppercase tracking-wider text-gold-dark">
                    Shop <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </p>
              </div>
            </Link>
          </motion.div>

          <div className="pointer-events-none absolute -right-2 top-6 hidden rotate-90 origin-right text-[10px] uppercase tracking-[0.35em] text-cocoa/60 lg:block">
            Jaipur — Mumbai Ateliers
          </div>
        </div>
      </div>
    </section>
  )
}
