import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

export default function Logo({ dark = false, className = '', onClick, compact = false }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('group inline-flex flex-col items-center select-none', className)}
      aria-label="VIONA Home"
    >
      <span className="flex items-center gap-2.5">
        <svg
          viewBox="0 0 28 28"
          className={cn(
            'h-6 w-6 transition-transform duration-700 ease-luxe group-hover:rotate-90',
            dark ? 'text-champagne' : 'text-gold'
          )}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 2 L17 8 L14 11 L11 8 Z" fill="currentColor" />
          <circle cx="14" cy="14" r="8.5" stroke="currentColor" strokeWidth="0.5" opacity="0.5" />
        </svg>
        <span
          className={cn(
            'font-display text-[28px] font-medium leading-none tracking-[0.28em] pl-1',
            dark ? 'text-ivory' : 'text-espresso'
          )}
        >
          VIONA
        </span>
      </span>
      {!compact && (
        <span
          className={cn(
            'mt-1.5 text-[8.5px] font-medium uppercase tracking-[0.42em] pl-1',
            dark ? 'text-ivory/55' : 'text-taupe'
          )}
        >
          Fine Bangles
        </span>
      )}
    </Link>
  )
}
