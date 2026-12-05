import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import Logo from './Logo'
import { useToast } from '../context/ToastContext'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { notify } = useToast()

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      notify('Please enter a valid email address', 'error')
      return
    }
    setSubscribed(true)
    notify('Welcome to the VIONA Circle', 'success', 'Private previews & atelier notes, once a month.')
  }

  return (
    <footer className="relative overflow-hidden border-t border-champagne/15 bg-noir text-ivory/75">
      <div className="container-luxe relative border-b border-champagne/12 py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow-light">The VIONA Circle</p>
            <h3 className="mt-3 font-display text-4xl font-light leading-[1.08] text-ivory sm:text-5xl">
              Private previews,{' '}
              <em className="text-gold-gradient font-normal italic">before anyone else.</em>
            </h3>
            <p className="mt-3 max-w-md text-sm font-light leading-relaxed text-ivory/55">
              Limited atelier drops, bridal trunk shows, and letters from our karigars — sent once a
              month, never more.
            </p>
          </div>
          <div className="lg:col-span-6 lg:pl-10">
            {subscribed ? (
              <div className="flex items-center gap-3 border border-champagne/30 bg-champagne/[0.06] px-5 py-4">
                <Check className="h-5 w-5 shrink-0 text-champagne" />
                <p className="text-sm font-light text-ivory">
                  You’re inside the Circle. A note from our atelier is on its way.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="w-full">
                  <label htmlFor="footer-email" className="label-noir">Email Address</label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-champagne/30 bg-transparent py-3.5 text-base font-light text-ivory placeholder:text-ivory/30 focus:border-champagne focus:outline-none"
                  />
                </div>
                <button type="submit" className="btn-gold shrink-0">
                  Join the Circle <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="container-luxe relative grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo dark />
          <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-ivory/55">
            Handcrafted gold bangles and modern heirlooms, made slowly in our Jaipur & Mumbai
            ateliers to be cherished across generations.
          </p>
          <div className="mt-6 flex items-center gap-2 text-[11px] font-light text-ivory/55">
            <ShieldCheck className="h-4 w-4 text-champagne" />
            BIS Hallmarked · Certified Diamonds · Insured Delivery
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[10.5px] font-medium uppercase tracking-wide2 text-champagne">
            Collections
          </h4>
          <ul className="mt-5 space-y-3 text-sm font-light">
            <li><Link to="/shop" className="transition hover:text-champagne">All Bangles</Link></li>
            <li><Link to="/shop?category=Signature+Gold" className="transition hover:text-champagne">Signature Gold</Link></li>
            <li><Link to="/shop?category=Fine+Diamonds" className="transition hover:text-champagne">Fine Diamonds</Link></li>
            <li><Link to="/shop?category=Bridal+Heirloom" className="transition hover:text-champagne">Bridal Heirloom</Link></li>
            <li><Link to="/shop?category=Everyday+Luxury" className="transition hover:text-champagne">Everyday Luxury</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-[10.5px] font-medium uppercase tracking-wide2 text-champagne">
            Client Care
          </h4>
          <ul className="mt-5 space-y-3 text-sm font-light">
            <li><Link to="/account?tab=orders" className="transition hover:text-champagne">Track Your Order</Link></li>
            <li><Link to="/login" className="transition hover:text-champagne">Sign In / Register</Link></li>
            <li><Link to="/#atelier" className="transition hover:text-champagne">Our Atelier & Craft</Link></li>
            <li><span className="block text-ivory/50">7-Day Easy Size Exchange</span></li>
            <li><span className="block text-ivory/50">Lifetime Buyback & Polish</span></li>
            <li>
              <Link to="/admin" className="inline-flex items-center gap-1.5 text-champagne/80 transition hover:text-champagne">
                Atelier Admin <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-[10.5px] font-medium uppercase tracking-wide2 text-champagne">
            Private Concierge
          </h4>
          <ul className="mt-5 space-y-3.5 text-sm font-light">
            <li>
              <a href="tel:+919833012345" className="flex items-center gap-3 transition hover:text-champagne">
                <Phone className="h-4 w-4 text-champagne/70" /> +91 98330 12345
              </a>
            </li>
            <li>
              <a href="mailto:care@viona.in" className="flex items-center gap-3 transition hover:text-champagne">
                <Mail className="h-4 w-4 text-champagne/70" /> care@viona.in
              </a>
            </li>
            <li className="flex items-start gap-3 text-ivory/60">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne/70" />
              <span>Kala Ghoda, Fort, Mumbai 400001<br />By private appointment</span>
            </li>
            <li className="flex items-center gap-3 pt-1 text-ivory/60">
              <Instagram className="h-4 w-4 text-champagne/70" /> @viona.finejewellery
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized maison watermark */}
      <div className="pointer-events-none relative select-none overflow-hidden border-t border-champagne/10">
        <p className="container-luxe -mb-[2vw] whitespace-nowrap pt-6 text-center font-display text-[21vw] font-light leading-[0.85] tracking-[0.14em] text-transparent [-webkit-text-stroke:1px_rgba(216,194,154,0.14)]">
          VIONA
        </p>
      </div>

      <div className="relative border-t border-champagne/10 bg-noir">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-[10.5px] font-light tracking-wide text-ivory/40 sm:flex-row">
          <p>© {new Date().getFullYear()} VIONA Fine Jewellery. All rights reserved.</p>
          <p>UPI · Visa · Mastercard · RuPay · Net Banking · Cash on Delivery</p>
        </div>
      </div>
    </footer>
  )
}
