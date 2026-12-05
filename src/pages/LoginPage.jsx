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
      <div className="relative hidden overflow-hidden bg-espresso lg:block">
        <img
          src={assetUrl('/images/hero.jpg')}
          alt="VIONA gold bangles"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-espresso/10" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-ivory">
          <p className="font-display text-4xl font-medium italic leading-snug">
            “Some pieces you wear.
            <br />
            The rare ones become part of you.”
          </p>
          <p className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-luxe text-champagne">
            <ShieldCheck className="h-4 w-4" /> The VIONA Private Client Experience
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
