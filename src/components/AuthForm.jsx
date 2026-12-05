import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Sparkles, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { cn } from '../lib/utils'

function friendlyError(message = '') {
  const msg = message.toLowerCase()
  if (msg.includes('invalid login credentials')) {
    return 'Incorrect email or password. New to VIONA? Switch to “Create Account”.'
  }
  if (msg.includes('already registered') || msg.includes('already exists')) {
    return 'An account with this email already exists. Please sign in instead.'
  }
  if (msg.includes('at least 6')) {
    return 'Please choose a password of at least 6 characters.'
  }
  if (msg.includes('rate limit')) {
    return 'Too many attempts. Please wait a moment and try again.'
  }
  return message || 'Something went wrong. Please try again.'
}

export default function AuthForm({
  intent = 'account',
  initialMode = 'signin',
  onSuccess,
  title,
  subtitle,
}) {
  const [mode, setMode] = useState(initialMode)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const { signIn, signUp } = useAuth()
  const { notify } = useToast()

  const isAdminIntent = intent === 'admin'
  const demoEmail = isAdminIntent ? 'admin@viona.in' : 'demo@viona.in'
  const demoPassword = 'Viona@123'

  const switchMode = (next) => {
    setError('')
    setMode(next)
  }

  const authenticate = async (e, p, name) => {
    if (mode === 'signup' && !isAdminIntent) {
      return await signUp(e, p, name)
    }
    return await signIn(e, p)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (mode === 'signup' && !isAdminIntent && fullName.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)
    try {
      const result = await authenticate(email, password, fullName)
      notify(
        mode === 'signup' ? `Welcome to VIONA, ${fullName.split(' ')[0]}` : 'Welcome back',
        'success',
        intent === 'checkout' ? 'Your bag is ready — complete your delivery details.' : undefined
      )
      onSuccess?.(result)
    } catch (err) {
      setError(friendlyError(err.message))
    } finally {
      setSubmitting(false)
    }
  }

  const handleDemo = async () => {
    setError('')
    setMode('signin')
    setEmail(demoEmail)
    setPassword(demoPassword)
    setSubmitting(true)
    try {
      const result = await signIn(demoEmail, demoPassword)
      notify(
        isAdminIntent ? 'Signed in to Atelier Admin' : 'Signed in as Demo Patron',
        'success'
      )
      onSuccess?.(result)
    } catch (err) {
      setError(friendlyError(err.message))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      {title && <h2 className="font-display text-3xl font-medium leading-tight sm:text-4xl">{title}</h2>}
      {subtitle && <p className="mt-2 text-sm font-light leading-relaxed text-taupe">{subtitle}</p>}

      {!isAdminIntent && (
        <div className="mt-6 grid grid-cols-2 border border-espresso/12 bg-cream/60 p-1">
          {[
            { id: 'signin', label: 'Sign In' },
            { id: 'signup', label: 'Create Account' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchMode(tab.id)}
              className={cn(
                'relative py-2.5 text-[11px] font-medium uppercase tracking-wide2 transition-colors duration-300',
                mode === tab.id ? 'text-ivory' : 'text-cocoa hover:text-espresso'
              )}
            >
              {mode === tab.id && (
                <motion.span
                  layoutId={`auth-tab-${intent}`}
                  className="absolute inset-0 bg-espresso"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <AnimatePresence initial={false}>
          {mode === 'signup' && !isAdminIntent && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pb-1">
                <label className="label-luxe" htmlFor={`name-${intent}`}>Full Name</label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
                  <input
                    id={`name-${intent}`}
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aisha Rahman"
                    className="input-luxe !pl-11"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div>
          <label className="label-luxe" htmlFor={`email-${intent}`}>Email Address</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
            <input
              id={`email-${intent}`}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isAdminIntent ? 'admin@viona.in' : 'you@example.com'}
              className="input-luxe !pl-11"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="label-luxe" htmlFor={`password-${intent}`}>Password</label>
            {mode === 'signin' && (
              <span className="mb-2 text-[11px] font-light text-taupe">Min. 6 characters</span>
            )}
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
            <input
              id={`password-${intent}`}
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-luxe !pl-11 !pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-taupe transition hover:text-espresso"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="border border-rose-200 bg-rose-50 px-4 py-3 text-xs leading-relaxed text-rose-800"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Please wait…
            </>
          ) : (
            <>
              {isAdminIntent
                ? 'Access Admin Panel'
                : intent === 'checkout'
                ? mode === 'signup'
                  ? 'Create Account & Continue'
                  : 'Sign In & Continue to Delivery'
                : mode === 'signup'
                ? 'Create My Account'
                : 'Sign In'}
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 border border-gold/25 bg-gold/[0.06] p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide2 text-gold-dark">
              <Sparkles className="h-3.5 w-3.5" />
              {isAdminIntent ? 'Demo Admin Access' : 'Instant Demo Patron'}
            </p>
            <p className="mt-1 text-xs font-light text-cocoa">
              <span className="font-medium">{demoEmail}</span> · <span className="font-medium">{demoPassword}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleDemo}
            disabled={submitting}
            className="shrink-0 border border-gold/40 bg-ivory px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-wider text-gold-dark transition hover:bg-gold hover:text-white disabled:opacity-50"
          >
            1-Click Login
          </button>
        </div>
      </div>
    </div>
  )
}
