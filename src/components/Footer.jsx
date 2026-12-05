import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import Logo from './Logo'
import { useToast } from '../context/ToastContext'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { notify } = useToast()

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      notify('Please enter a valid email address', 'error')
      return
    }
    setSubscribed(true)
    notify('Welcome to the VIONA Circle', 'success', 'Private previews & atelier notes, once a month.')
  }

  return (
    <footer className="bg-espresso text-ivory/80">
      <div className="container-luxe border-b border-ivory/10 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-luxe text-champagne">The Viona Circle</p>
            <h3 className="mt-3 font-display text-3xl font-medium text-ivory sm:text-4xl">
              Private previews, before anyone else.
            </h3>
            <p className="mt-2 max-w-md text-sm font-light leading-relaxed text-ivory/60">
              Be first to discover limited atelier drops, bridal trunk shows and styling notes.
            </p>
          </div>
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-3 border border-champagne/30 bg-ivory/5 px-5 py-4">
                <Check className="h-5 w-5 text-champagne" />
                <p className="text-sm font-light text-ivory">
                  You’re on the list. A note from our atelier is on its way.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full border border-ivory/20 bg-transparent px-5 py-4 text-sm text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 bg-champagne px-7 py-4 text-[11px] font-medium uppercase tracking-wide2 text-espresso transition hover:bg-ivory"
                >
                  Join <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="container-luxe grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo dark />
          <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-ivory/60">
            Handcrafted gold bangles and modern heirlooms, made slowly in our Jaipur & Mumbai
            ateliers to be cherished across generations.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs font-light text-ivory/60">
            <ShieldCheck className="h-4 w-4 text-champagne" />
            BIS Hallmarked · Certified Diamonds · Insured Delivery
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-[11px] font-medium uppercase tracking-wide2 text-champagne">
            Collections
          </h4>
          <ul className="mt-5 space-y-3 text-sm font-light">
            <li><Link to="/shop" className="transition hover:text-ivory">All Bangles</Link></li>
            <li><Link to="/shop?category=Signature+Gold" className="transition hover:text-ivory">Signature Gold</Link></li>
            <li><Link to="/shop?category=Fine+Diamonds" className="transition hover:text-ivory">Fine Diamonds</Link></li>
            <li><Link to="/shop?category=Bridal+Heirloom" className="transition hover:text-ivory">Bridal Heirloom</Link></li>
            <li><Link to="/shop?category=Everyday+Luxury" className="transition hover:text-ivory">Everyday Luxury</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-[11px] font-medium uppercase tracking-wide2 text-champagne">
            Client Care
          </h4>
          <ul className="mt-5 space-y-3 text-sm font-light">
            <li><Link to="/account?tab=orders" className="transition hover:text-ivory">Track Your Order</Link></li>
            <li><Link to="/login" className="transition hover:text-ivory">Sign In / Register</Link></li>
            <li><span className="block text-ivory/60">7-Day Easy Size Exchange</span></li>
            <li><span className="block text-ivory/60">Lifetime Buyback & Polish</span></li>
            <li>
              <Link to="/admin" className="inline-flex items-center gap-1.5 text-champagne/90 transition hover:text-champagne">
                Atelier Admin <ArrowRight className="h-3 w-3" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-[11px] font-medium uppercase tracking-wide2 text-champagne">
            Private Concierge
          </h4>
          <ul className="mt-5 space-y-3.5 text-sm font-light">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-champagne/80" /> +91 98330 12345
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-champagne/80" /> care@viona.in
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne/80" />
              <span>Kala Ghoda, Fort, Mumbai 400001<br />By private appointment</span>
            </li>
            <li className="flex items-center gap-3 pt-1">
              <Instagram className="h-4 w-4 text-champagne/80" /> @viona.finejewellery
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-3 py-6 text-[11px] font-light tracking-wide text-ivory/45 sm:flex-row">
          <p>© {new Date().getFullYear()} VIONA Fine Jewellery. All rights reserved.</p>
          <p>UPI · Visa · Mastercard · RuPay · Net Banking · Cash on Delivery</p>
        </div>
      </div>
    </footer>
  )
}
