import { assetUrl } from '../lib/utils'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import AuthForm from '../components/AuthForm'
import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { user, loading } = useAuth()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const redirect = searchParams.get('redirect') || ''

  if (!loading && user) {
    return <Navigate to={redirect || '/account'} replace />
  }

  const handleSuccess = ({ profile }) => {
    if (redirect) navigate(redirect, { replace: true })
    else navigate(profile?.role === 'admin' ? '/admin' : '/account', { replace: true })
  }

  return (
    <div className="grid min-h-[calc(100dvh-104px)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-noir lg:block">
        <img
          src={assetUrl('/images/editorial/hero-noir.jpg')}
          alt="VIONA 22K gold and diamond bangles on black silk"
          className="h-full w-full object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/40 to-noir/20" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-ivory">
          <p className="eyebrow-light mb-5">The Private Client Salon</p>
          <p className="font-display text-[42px] font-light leading-[1.12]">
            “Some pieces you wear.
            <br />
            <em className="text-gold-gradient">The rare ones become part of you.”</em>
          </p>
          <p className="mt-6 flex items-center gap-2 text-[10.5px] uppercase tracking-luxe text-champagne">
            <ShieldCheck className="h-4 w-4" /> Saved sizes · Order tracking · Priority concierge
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-9 flex items-center justify-between lg:hidden">
            <Logo />
          </div>
          <Link
            to="/shop"
            className="mb-7 inline-flex items-center gap-1.5 text-xs font-light text-taupe transition hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Continue exploring
          </Link>

          <AuthForm
            intent="account"
            title="Welcome to VIONA"
            subtitle="Sign in to track your orders, save your bangle size, and enjoy a faster checkout."
            onSuccess={handleSuccess}
          />
        </div>
      </div>
    </div>
  )
}
