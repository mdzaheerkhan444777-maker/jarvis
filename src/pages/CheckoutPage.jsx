import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Loader2,
  Lock,
  LogOut,
  ShieldCheck,
  Smartphone,
  User,
} from 'lucide-react'
import AuthForm from '../components/AuthForm'
import OrderSummary from '../components/OrderSummary'
import { useAuth } from '../context/AuthContext'
import { useStore } from '../context/StoreContext'
import { useToast } from '../context/ToastContext'
import { INDIAN_STATES, cn, formatINR } from '../lib/utils'

const LAST_ADDRESS_KEY = 'viona_last_address'

const PAYMENT_METHODS = [
  { id: 'UPI', title: 'UPI', subtitle: 'GPay, PhonePe, Paytm & BHIM', icon: Smartphone, tag: 'Fastest' },
  { id: 'Card', title: 'Credit / Debit Card', subtitle: 'Visa, Mastercard & RuPay · EMI available', icon: CreditCard },
  { id: 'Cash on Delivery', title: 'Cash on Delivery', subtitle: 'Pay securely when your heirloom arrives', icon: Banknote },
]

function Stepper({ active }) {
  const steps = ['Sign In', 'Delivery', 'Payment']
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4">
      {steps.map((label, idx) => {
        const num = idx + 1
        const done = num < active
        const current = num === active
        return (
          <div key={label} className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-medium transition-all duration-500',
                  done
                    ? 'border-gold bg-gold text-white'
                    : current
                    ? 'border-espresso bg-espresso text-ivory'
                    : 'border-espresso/20 text-taupe'
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : num}
              </span>
              <span
                className={cn(
                  'text-[11px] font-medium uppercase tracking-wide2',
                  current ? 'text-espresso' : done ? 'text-gold-dark' : 'text-taupe'
                )}
              >
                {label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <span className={cn('h-px w-6 sm:w-12', done ? 'bg-gold' : 'bg-espresso/15')} />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function CheckoutPage() {
  const { user, loading: authLoading, displayName, profile, signOut } = useAuth()
  const { cart, total, placeOrder, orders, ordersLoading } = useStore()
  const { notify } = useToast()
  const navigate = useNavigate()

  const [step, setStep] = useState(2)
  const [placing, setPlacing] = useState(false)
  const [errors, setErrors] = useState({})
  const [paymentMethod, setPaymentMethod] = useState('UPI')
  const [upiId, setUpiId] = useState('')
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' })

  const lastOrderAddress = orders.find((o) => o.shipping_address?.line1)?.shipping_address
  const savedAddress = (() => {
    try {
      return JSON.parse(localStorage.getItem(LAST_ADDRESS_KEY) || 'null')
    } catch {
      return null
    }
  })()

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  })

  useEffect(() => {
    if (user && !ordersLoading) {
      const addr = savedAddress || lastOrderAddress || {}
      setForm((prev) => ({
        fullName: prev.fullName || addr.fullName || displayName || '',
        phone:
          prev.phone ||
          addr.phone ||
          (profile?.phone ? profile.phone.replace(/^\+91\s*/, '') : '') ||
          '',
        line1: prev.line1 || addr.line1 || '',
        line2: prev.line2 || addr.line2 || '',
        city: prev.city || addr.city || '',
        state: prev.state || addr.state || '',
        pincode: prev.pincode || addr.pincode || '',
      }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, ordersLoading, profile?.phone])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step, user?.id])

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validateDelivery = (e) => {
    e.preventDefault()
    const next = {}
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter recipient’s full name'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '')))
      next.phone = 'Enter a valid 10-digit Indian mobile number'
    if (form.line1.trim().length < 4) next.line1 = 'Please enter flat / house & street'
    if (form.city.trim().length < 2) next.city = 'Please enter your city'
    if (!form.state) next.state = 'Please select your state'
    if (!/^\d{6}$/.test(form.pincode)) next.pincode = 'Enter a valid 6-digit PIN code'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setStep(3)
  }

  const handlePlaceOrder = async () => {
    if (paymentMethod === 'Card') {
      if (card.number.replace(/\s/g, '').length < 16) {
        notify('Please enter a valid 16-digit card number', 'error')
        return
      }
      if (!/^\d{2}\/\d{2}$/.test(card.expiry) || card.cvv.length < 3 || !card.name.trim()) {
        notify('Please complete your card details', 'error')
        return
      }
    }
    if (paymentMethod === 'UPI' && upiId && !/^[\w.-]+@[\w]+$/.test(upiId.trim())) {
      notify('Please check your UPI ID (e.g. name@okhdfcbank)', 'error')
      return
    }

    setPlacing(true)
    try {
      await new Promise((r) => setTimeout(r, 1100))
      const cleanPhone = `+91 ${form.phone.replace(/\s/g, '')}`
      localStorage.setItem(
        LAST_ADDRESS_KEY,
        JSON.stringify({ ...form, phone: form.phone.replace(/\s/g, '') })
      )
      const created = await placeOrder({
        shippingAddress: form,
        paymentMethod,
        phone: cleanPhone,
      })
      notify(`Order ${created.order_number} confirmed`, 'success', 'A confirmation note is on its way.')
      navigate(`/order-success/${created.order_number}`, { state: { order: created }, replace: true })
    } catch (err) {
      notify('Could not place your order', 'error', err.message)
    } finally {
      setPlacing(false)
    }
  }

  if (cart.length === 0 && !placing) {
    return (
      <div className="container-luxe py-24 text-center">
        <p className="eyebrow">Checkout</p>
        <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Your bag is currently empty</h1>
        <p className="mx-auto mt-3 max-w-md text-sm font-light text-taupe">
          Once you add a bangle to your bag, you can sign in and complete your order here in under a
          minute.
        </p>
        <Link to="/shop" className="btn-primary mt-8">
          Explore the Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  const activeStep = !user ? 1 : step

  return (
    <div className="min-h-[80vh] bg-ivory py-10 lg:py-14">
      <div className="container-luxe">
        <div className="text-center">
          <p className="eyebrow">Secure Checkout</p>
          <h1 className="mt-2 font-display text-4xl font-medium sm:text-5xl">
            {!user ? 'One step before it’s yours.' : step === 2 ? 'Where shall we deliver?' : 'Complete your order'}
          </h1>
          <div className="mt-7">
            <Stepper active={activeStep} />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {authLoading ? (
                <motion.div key="loading" className="skeleton h-80 w-full" />
              ) : !user ? (
                <motion.div
                  key="auth"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-6 flex items-start gap-3.5 border border-gold/25 bg-gold/[0.06] p-4">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    <p className="text-sm font-light leading-relaxed text-cocoa">
                      <strong className="font-medium">Your bag is reserved.</strong> Sign in or create
                      your VIONA account to securely place your order and track insured delivery.
                      Your selected sizes are saved.
                    </p>
                  </div>

                  <div className="border border-espresso/10 bg-white/50 p-6 sm:p-8">
                    <AuthForm
                      intent="checkout"
                      title="Sign in to continue"
                      subtitle="New patron? Creating an account takes less than 10 seconds."
                      onSuccess={() => setStep(2)}
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-espresso/10 bg-white/60 px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso font-display text-base text-champagne">
                        {(displayName || 'V').charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{displayName}</p>
                        <p className="text-xs font-light text-taupe">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={async () => {
                        await signOut()
                        setStep(2)
                      }}
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-taupe transition hover:text-espresso"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Switch account
                    </button>
                  </div>

                  {step === 2 ? (
                    <form
                      onSubmit={validateDelivery}
                      className="border border-espresso/10 bg-white/50 p-6 sm:p-8"
                    >
                      <h2 className="font-display text-2xl font-medium">Delivery Address</h2>
                      <p className="mt-1 text-xs font-light text-taupe">
                        Shipped in discreet, tamper-proof insured packaging.
                      </p>

                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="label-luxe">Full Name *</label>
                          <input
                            value={form.fullName}
                            onChange={(e) => setField('fullName', e.target.value)}
                            className={cn('input-luxe', errors.fullName && '!border-rose-400')}
                            placeholder="Recipient’s full name"
                          />
                          {errors.fullName && <p className="mt-1 text-[11px] text-rose-600">{errors.fullName}</p>}
                        </div>
                        <div>
                          <label className="label-luxe">Mobile Number *</label>
                          <div className="relative">
                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-taupe">
                              +91
                            </span>
                            <input
                              value={form.phone}
                              onChange={(e) =>
                                setField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))
                              }
                              inputMode="tel"
                              className={cn('input-luxe !pl-12', errors.phone && '!border-rose-400')}
                              placeholder="98765 43210"
                            />
                          </div>
                          {errors.phone && <p className="mt-1 text-[11px] text-rose-600">{errors.phone}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label-luxe">Flat, House No., Building & Street *</label>
                          <input
                            value={form.line1}
                            onChange={(e) => setField('line1', e.target.value)}
                            className={cn('input-luxe', errors.line1 && '!border-rose-400')}
                            placeholder="e.g. 14, Marine Drive, Worli"
                          />
                          {errors.line1 && <p className="mt-1 text-[11px] text-rose-600">{errors.line1}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label-luxe">Area / Landmark (Optional)</label>
                          <input
                            value={form.line2}
                            onChange={(e) => setField('line2', e.target.value)}
                            className="input-luxe"
                            placeholder="Near …"
                          />
                        </div>
                        <div>
                          <label className="label-luxe">PIN Code *</label>
                          <input
                            value={form.pincode}
                            onChange={(e) =>
                              setField('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))
                            }
                            inputMode="numeric"
                            className={cn('input-luxe', errors.pincode && '!border-rose-400')}
                            placeholder="400001"
                          />
                          {errors.pincode && <p className="mt-1 text-[11px] text-rose-600">{errors.pincode}</p>}
                        </div>
                        <div>
                          <label className="label-luxe">City *</label>
                          <input
                            value={form.city}
                            onChange={(e) => setField('city', e.target.value)}
                            className={cn('input-luxe', errors.city && '!border-rose-400')}
                            placeholder="Mumbai"
                          />
                          {errors.city && <p className="mt-1 text-[11px] text-rose-600">{errors.city}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label-luxe">State *</label>
                          <select
                            value={form.state}
                            onChange={(e) => setField('state', e.target.value)}
                            className={cn('input-luxe', errors.state && '!border-rose-400')}
                          >
                            <option value="">Select state</option>
                            {INDIAN_STATES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          {errors.state && <p className="mt-1 text-[11px] text-rose-600">{errors.state}</p>}
                        </div>
                      </div>

                      <button type="submit" className="btn-primary mt-7 w-full">
                        Continue to Payment <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  ) : (
                    <div className="border border-espresso/10 bg-white/50 p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4 border-b border-espresso/10 pb-5">
                        <div>
                          <p className="text-[10.5px] uppercase tracking-wide2 text-taupe">Delivering to</p>
                          <p className="mt-1 text-sm font-medium">
                            {form.fullName} · +91 {form.phone}
                          </p>
                          <p className="mt-0.5 text-xs font-light leading-relaxed text-cocoa">
                            {form.line1}
                            {form.line2 ? `, ${form.line2}` : ''}, {form.city}, {form.state} — {form.pincode}
                          </p>
                        </div>
                        <button
                          onClick={() => setStep(2)}
                          className="shrink-0 text-xs font-medium text-gold-dark underline underline-offset-4"
                        >
                          Edit
                        </button>
                      </div>

                      <h2 className="mt-6 font-display text-2xl font-medium">Payment Method</h2>
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-light text-taupe">
                        <Lock className="h-3 w-3" /> 256-bit encrypted · Demo mode (no real charge)
                      </p>

                      <div className="mt-5 space-y-3">
                        {PAYMENT_METHODS.map((m) => {
                          const selected = paymentMethod === m.id
                          return (
                            <div
                              key={m.id}
                              onClick={() => setPaymentMethod(m.id)}
                              className={cn(
                                'cursor-pointer border transition-all duration-300',
                                selected
                                  ? 'border-gold bg-gold/[0.05]'
                                  : 'border-espresso/12 bg-white hover:border-espresso/30'
                              )}
                            >
                              <div className="flex items-center gap-3.5 p-4">
                                <span
                                  className={cn(
                                    'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border',
                                    selected ? 'border-gold' : 'border-espresso/30'
                                  )}
                                >
                                  {selected && <span className="h-2 w-2 rounded-full bg-gold" />}
                                </span>
                                <m.icon className="h-5 w-5 text-gold-dark" strokeWidth={1.5} />
                                <div className="flex-1">
                                  <p className="flex items-center gap-2 text-sm font-medium">
                                    {m.title}
                                    {m.tag && (
                                      <span className="bg-gold/15 px-2 py-0.5 text-[9.5px] uppercase tracking-wider text-gold-dark">
                                        {m.tag}
                                      </span>
                                    )}
                                  </p>
                                  <p className="text-xs font-light text-taupe">{m.subtitle}</p>
                                </div>
                              </div>

                              <AnimatePresence initial={false}>
                                {selected && m.id === 'UPI' && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="border-t border-gold/15 px-4 pb-4 pt-3">
                                      <label className="text-[11px] font-medium uppercase tracking-wider text-cocoa">
                                        Your UPI ID (optional in demo)
                                      </label>
                                      <input
                                        value={upiId}
                                        onChange={(e) => setUpiId(e.target.value)}
                                        placeholder="yourname@okhdfcbank"
                                        className="input-luxe mt-2 !py-2.5"
                                      />
                                    </div>
                                  </motion.div>
                                )}
                                {selected && m.id === 'Card' && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="grid gap-3 border-t border-gold/15 px-4 pb-4 pt-3 sm:grid-cols-2">
                                      <div className="sm:col-span-2">
                                        <input
                                          value={card.number}
                                          onChange={(e) =>
                                            setCard((c) => ({
                                              ...c,
                                              number: e.target.value
                                                .replace(/\D/g, '')
                                                .slice(0, 16)
                                                .replace(/(\d{4})(?=\d)/g, '$1 '),
                                            }))
                                          }
                                          inputMode="numeric"
                                          placeholder="Card Number · 4242 4242 4242 4242"
                                          className="input-luxe !py-2.5"
                                        />
                                      </div>
                                      <input
                                        value={card.expiry}
                                        onChange={(e) => {
                                          const digits = e.target.value.replace(/\D/g, '').slice(0, 4)
                                          setCard((c) => ({
                                            ...c,
                                            expiry:
                                              digits.length > 2
                                                ? `${digits.slice(0, 2)}/${digits.slice(2)}`
                                                : digits,
                                          }))
                                        }}
                                        placeholder="MM/YY"
                                        className="input-luxe !py-2.5"
                                      />
                                      <input
                                        value={card.cvv}
                                        onChange={(e) =>
                                          setCard((c) => ({
                                            ...c,
                                            cvv: e.target.value.replace(/\D/g, '').slice(0, 3),
                                          }))
                                        }
                                        type="password"
                                        placeholder="CVV"
                                        className="input-luxe !py-2.5"
                                      />
                                      <div className="sm:col-span-2">
                                        <input
                                          value={card.name}
                                          onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))}
                                          placeholder="Name on card"
                                          className="input-luxe !py-2.5"
                                        />
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          )
                        })}
                      </div>

                      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="btn-outline sm:w-auto"
                        >
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button
                          type="button"
                          onClick={handlePlaceOrder}
                          disabled={placing}
                          className="btn-primary flex-1"
                        >
                          {placing ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" /> Securing your heirloom…
                            </>
                          ) : (
                            <>
                              <ShieldCheck className="h-4 w-4" />
                              {paymentMethod === 'Cash on Delivery'
                                ? `Confirm Order · ${formatINR(total)}`
                                : `Pay ${formatINR(total)} & Place Order`}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5">
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  )
}
