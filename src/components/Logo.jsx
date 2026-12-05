import { Link } from 'react-router-dom'
import { cn } from '../lib/utils'

export default function Logo({ dark = false, className = '', onClick, compact = false }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={cn('group inline-flex select-none flex-col items-center', className)}
      aria-label="VIONA Home"
    >
      <span className="flex items-center gap-2.5">
        <svg
          viewBox="0 0 30 30"
          className={cn(
            'h-[26px] w-[26px] transition-transform duration-1000 ease-luxe group-hover:rotate-180',
            dark ? 'text-champagne' : 'text-gold'
          )}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="15" cy="15" r="13" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="15" cy="15" r="10" stroke="currentColor" strokeWidth="0.4" opacity="0.45" />
          <path d="M9.5 9.5 L15 21 L20.5 9.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 2 L16.6 5 L15 6.8 L13.4 5 Z" fill="currentColor" />
        </svg>
        <span
          className={cn(
            'pl-1 font-display text-[30px] font-medium leading-none tracking-[0.3em]',
            dark ? 'text-ivory' : 'text-espresso'
          )}
        >
          VIONA
        </span>
      </span>
      {!compact && (
        <span
          className={cn(
            'mt-1.5 pl-1 text-[8px] font-normal uppercase tracking-[0.48em]',
            dark ? 'text-champagne/70' : 'text-taupe'
          )}
        >
          Fine Bangles
        </span>
      )}
    </Link>
  )
}
