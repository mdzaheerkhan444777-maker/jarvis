import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Video,
  X,
} from 'lucide-react'
import Modal from './Modal'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { assetUrl, cn } from '../lib/utils'

const STORAGE_KEY = 'viona_concierge_requests'
const CONCIERGE_WHATSAPP = '919833012345'

const FORMATS = [
  {
    id: 'Mumbai Salon',
    title: 'Private Salon',
    detail: 'Kala Ghoda, Mumbai · 60 min',
    icon: MapPin,
  },
  {
    id: 'Virtual Appointment',
    title: 'Video Styling',
    detail: '1:1 with a jewellery stylist',
    icon: Video,
  },
  {
    id: 'WhatsApp Concierge',
    title: 'WhatsApp',
    detail: 'Sizing, stacks & bridal edits',
    icon: MessageCircle,
  },
]

const INTERESTS = ['Bridal Trousseau', 'Signature Gold Kadas', 'Diamond Bangles', 'Bespoke Heirloom']

function localDateString(offsetDays = 1) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const tz = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - tz).toISOString().slice(0, 10)
}

function formatPrettyDate(value) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`))
}

export default function ConciergeModal({ open, onClose, defaultInterest = 'Bridal Trousseau' }) {
  const { user, displayName, profile } = useAuth()
  const { notify } = useToast()

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    city: '',
    format: 'Mumbai Salon',
    interest: defaultInterest,
    date: localDateString(1),
    time: '11:00 – 13:00',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    if (!open) return
    setBooking(null)
    setErrors({})
    setForm((prev) => ({
      ...prev,
      fullName: prev.fullName || (user ? displayName : '') || '',
      phone:
        prev.phone ||
        (profile?.phone ? profile.phone.replace(/^\+91\s*/, '') : ''),
      interest: INTERESTS.includes(defaultInterest) ? defaultInterest : INTERESTS[0],
    }))
  }, [open, defaultInterest, user, displayName, profile?.phone])

  const minDate = useMemo(() => localDateString(0), [])

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const whatsappUrl = useMemo(() => {
    if (!booking) return '#'
    const message = [
      'Namaste VIONA Concierge,',
      `I would like to request a ${booking.format} for ${booking.interest}.`,
      `Name: ${booking.fullName}`,
      `City: ${booking.city}`,
      `Preferred: ${formatPrettyDate(booking.date)} · ${booking.time}`,
      booking.notes ? `Notes: ${booking.notes}` : '',
      `Reference: ${booking.reference}`,
    ]
      .filter(Boolean)
      .join('\n')
    return `https://wa.me/${CONCIERGE_WHATSAPP}?text=${encodeURIComponent(message)}`
  }, [booking])

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    const digits = form.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')

    if (form.fullName.trim().length < 2) nextErrors.fullName = 'Please share your full name.'
    if (!/^[6-9]\d{9}$/.test(digits)) nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (form.city.trim().length < 2) nextErrors.city = 'Please share your city.'
    if (!form.date || form.date < minDate) nextErrors.date = 'Please choose an upcoming date.'

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const reference = `VC-${Math.random().toString(36).slice(2, 6).toUpperCase()}${String(
      Date.now()
    ).slice(-2)}`
    const record = {
      ...form,
      fullName: form.fullName.trim(),
      phone: `+91 ${digits}`,
      city: form.city.trim(),
      reference,
      email: user?.email || null,
      createdAt: new Date().toISOString(),
    }

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 20)))
    } catch {
      // Storage may be unavailable in strict private browsing; confirmation still works.
    }

    setBooking(record)
    notify(
      'Private appointment requested',
      'success',
      `Reference ${reference} · Confirm instantly via WhatsApp below.`
    )
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidth="max-w-4xl"
      showClose={false}
      className="dark-date border border-champagne/20 bg-noir text-ivory shadow-noir"
    >
      <button
        onClick={onClose}
        aria-label="Close concierge"
        className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-champagne/25 bg-noir/60 text-champagne backdrop-blur transition hover:rotate-90 hover:bg-champagne hover:text-noir"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="grid md:grid-cols-12">
        <div className="relative hidden overflow-hidden md:col-span-5 md:block">
          <img
            src={assetUrl('/images/editorial/salon-noir.jpg')}
            alt="VIONA private salon gold and diamond bangles"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/35 to-noir/10" />
          <div className="relative flex h-full flex-col justify-between p-8">
            <p className="eyebrow-light flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" /> By Private Appointment
            </p>
            <div>
              <p className="font-display text-4xl font-light leading-[1.05]">
                Your personal
                <br />
                <em className="text-gold-gradient">salon experience.</em>
              </p>
              <div className="mt-6 space-y-2.5 text-xs font-light text-ivory/70">
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-3.5 w-3.5 text-champagne" /> Kala Ghoda, Fort, Mumbai
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-3.5 w-3.5 text-champagne" /> Mon – Sat · 11:00 AM – 7:00 PM IST
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 text-champagne" /> +91 98330 12345
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-9 md:col-span-7">
          {booking ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[460px] flex-col justify-center py-4"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-champagne/40 bg-champagne/10 text-champagne">
                <Check className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <p className="eyebrow-light mt-6">Request Received · {booking.reference}</p>
              <h3 className="mt-3 font-display text-4xl font-light leading-tight">
                We look forward to
                <br />
                <em className="text-gold-gradient">welcoming you, {booking.fullName.split(' ')[0]}.</em>
              </h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-ivory/65">
                Your {booking.format.toLowerCase()} request for{' '}
                <span className="text-ivory">{booking.interest}</span> is noted for{' '}
                <span className="text-champagne">
                  {formatPrettyDate(booking.date)} · {booking.time}
                </span>
                . Send your reference to our concierge on WhatsApp for immediate confirmation.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-champagne/15 py-4 text-xs">
                <div>
                  <p className="uppercase tracking-wide2 text-ivory/40">Format</p>
                  <p className="mt-1 text-ivory">{booking.format}</p>
                </div>
                <div>
                  <p className="uppercase tracking-wide2 text-ivory/40">Contact</p>
                  <p className="mt-1 text-ivory">{booking.phone}</p>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-gold flex-1"
                >
                  <MessageCircle className="h-4 w-4" /> Confirm on WhatsApp
                </a>
                <button onClick={onClose} className="btn-noir-outline">
                  Continue Exploring
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              <p className="eyebrow-light">Private Client Concierge</p>
              <h3 className="mt-2 pr-10 font-display text-3xl font-light leading-tight sm:text-4xl">
                Reserve a <em className="text-gold-gradient">private viewing.</em>
              </h3>
              <p className="mt-2 text-[13px] font-light leading-relaxed text-ivory/60">
                Try your size, layer a signature stack, or curate a bridal trousseau with our stylists
                — complimentary and unhurried.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {FORMATS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setField('format', item.id)}
                      className={cn(
                        'border p-3 text-left transition-all duration-300',
                        form.format === item.id
                          ? 'border-champagne bg-champagne/10'
                          : 'border-champagne/15 bg-white/[0.02] hover:border-champagne/40'
                      )}
                    >
                      <item.icon className="h-4 w-4 text-champagne" strokeWidth={1.4} />
                      <p className="mt-2 text-xs font-medium text-ivory">{item.title}</p>
                      <p className="mt-0.5 text-[10.5px] font-light text-ivory/50">{item.detail}</p>
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-noir" htmlFor="concierge-name">Full Name</label>
                    <input
                      id="concierge-name"
                      type="text"
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => setField('fullName', e.target.value)}
                      placeholder="Aisha Rahman"
                      className="input-noir"
                    />
                    {errors.fullName && <p className="mt-1 text-[11px] text-rose-300">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="label-noir" htmlFor="concierge-phone">Mobile Number</label>
                    <input
                      id="concierge-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setField('phone', e.target.value)}
                      placeholder="98765 43210"
                      className="input-noir"
                    />
                    {errors.phone && <p className="mt-1 text-[11px] text-rose-300">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-noir" htmlFor="concierge-city">City</label>
                    <input
                      id="concierge-city"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => setField('city', e.target.value)}
                      placeholder="Mumbai"
                      className="input-noir"
                    />
                    {errors.city && <p className="mt-1 text-[11px] text-rose-300">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="label-noir" htmlFor="concierge-interest">I’m exploring</label>
                    <select
                      id="concierge-interest"
                      value={form.interest}
                      onChange={(e) => setField('interest', e.target.value)}
                      className="input-noir appearance-none [&>option]:bg-noir"
                    >
                      {INTERESTS.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-noir" htmlFor="concierge-date">Preferred Date</label>
                    <input
                      id="concierge-date"
                      type="date"
                      min={minDate}
                      value={form.date}
                      onChange={(e) => setField('date', e.target.value)}
                      className="input-noir"
                    />
                    {errors.date && <p className="mt-1 text-[11px] text-rose-300">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="label-noir" htmlFor="concierge-time">Preferred Time (IST)</label>
                    <select
                      id="concierge-time"
                      value={form.time}
                      onChange={(e) => setField('time', e.target.value)}
                      className="input-noir appearance-none [&>option]:bg-noir"
                    >
                      {['11:00 – 13:00', '13:00 – 15:00', '15:00 – 17:00', '17:00 – 19:00'].map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label-noir" htmlFor="concierge-notes">
                    Notes <span className="normal-case tracking-normal text-ivory/35">(optional)</span>
                  </label>
                  <input
                    id="concierge-notes"
                    type="text"
                    value={form.notes}
                    onChange={(e) => setField('notes', e.target.value)}
                    placeholder="Bangle size 2.6 · Wedding in February"
                    className="input-noir"
                  />
                </div>

                <button type="submit" className="btn-gold w-full">
                  <CalendarDays className="h-4 w-4" /> Request Appointment
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-center text-[10.5px] font-light text-ivory/40">
                  No obligation to purchase · Your details stay private to VIONA
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
