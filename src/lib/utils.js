import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function assetUrl(path) {
  if (!path || typeof path !== 'string') return path
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  return path.startsWith('/') ? `${base}${path}` : path
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount || 0))
}

export function formatDate(dateStr, opts = {}) {
  if (!dateStr) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...opts,
  }).format(new Date(dateStr))
}

export function formatTime(dateStr) {
  if (!dateStr) return ''
  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(dateStr))
}

export function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return formatDate(dateStr)
}

export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled']

export const STATUS_STYLES = {
  Pending: 'bg-amber-50 text-amber-800 border-amber-200',
  Confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  Packed: 'bg-violet-50 text-violet-800 border-violet-200',
  Shipped: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Cancelled: 'bg-rose-50 text-rose-800 border-rose-200',
}

export const STATUS_DOT = {
  Pending: 'bg-amber-500',
  Confirmed: 'bg-blue-500',
  Packed: 'bg-violet-500',
  Shipped: 'bg-cyan-500',
  Delivered: 'bg-emerald-500',
  Cancelled: 'bg-rose-500',
}

export function generateOrderNumber() {
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `VN-${rand}`
}

export const BANGLE_SIZES = [
  { size: '2.2', inches: '2.125', mm: '54.0', fit: 'Petite' },
  { size: '2.4', inches: '2.250', mm: '57.2', fit: 'Small' },
  { size: '2.6', inches: '2.375', mm: '60.3', fit: 'Medium · Most popular' },
  { size: '2.8', inches: '2.500', mm: '63.5', fit: 'Large' },
  { size: '2.10', inches: '2.625', mm: '66.7', fit: 'Extra Large' },
]

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra',
  'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
]

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}
