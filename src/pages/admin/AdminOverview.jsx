import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowRight,
  IndianRupee,
  Package,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { ORDER_STATUSES, STATUS_DOT, STATUS_STYLES, cn, formatINR, timeAgo, assetUrl } from '../../lib/utils'

function RevenueChart({ data }) {
  const [hover, setHover] = useState(null)
  const width = 680
  const height = 210
  const padX = 14
  const padTop = 20
  const padBottom = 30
  const max = Math.max(...data.map((d) => d.value), 10000)
  const stepX = (width - padX * 2) / Math.max(data.length - 1, 1)

  const points = data.map((d, i) => ({
    x: padX + i * stepX,
    y: padTop + (1 - d.value / max) * (height - padTop - padBottom),
    ...d,
  }))

  let linePath = ''
  if (points.length > 0) {
    linePath = `M ${points[0].x} ${points[0].y}`
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1]
      const curr = points[i]
      const cx = (prev.x + curr.x) / 2
      linePath += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`
    }
  }
  const areaPath = `${linePath} L ${points[points.length - 1]?.x ?? 0} ${height - padBottom} L ${points[0]?.x ?? 0} ${height - padBottom} Z`

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A8844B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#A8844B" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={padX}
            x2={width - padX}
            y1={padTop + (1 - f) * (height - padTop - padBottom)}
            y2={padTop + (1 - f) * (height - padTop - padBottom)}
            stroke="#1E1A16"
            strokeOpacity="0.06"
            strokeDasharray="3 4"
          />
        ))}

        <motion.path
          d={areaPath}
          fill="url(#revFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke="#A8844B"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {points.map((p, i) => (
          <g key={p.key}>
            <rect
              x={p.x - stepX / 2}
              y={0}
              width={stepX}
              height={height}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
            />
            {(p.value > 0 || hover === i) && (
              <circle
                cx={p.x}
                cy={p.y}
                r={hover === i ? 5 : 3}
                fill="#FAF8F4"
                stroke="#A8844B"
                strokeWidth="2"
                className="pointer-events-none transition-all"
              />
            )}
            {(i % 2 === 0 || i === points.length - 1) && (
              <text
                x={p.x}
                y={height - 8}
                textAnchor="middle"
                className="fill-taupe text-[10px]"
              >
                {p.label}
              </text>
            )}
          </g>
        ))}

        {hover !== null && points[hover] && (
          <g className="pointer-events-none">
            <line
              x1={points[hover].x}
              x2={points[hover].x}
              y1={padTop}
              y2={height - padBottom}
              stroke="#A8844B"
              strokeOpacity="0.3"
            />
          </g>
        )}
      </svg>
      {hover !== null && points[hover] && (
        <div
          className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 border border-espresso/10 bg-espresso px-3 py-2 text-ivory shadow-luxe"
          style={{
            left: `${Math.min(88, Math.max(12, (points[hover].x / width) * 100))}%`,
          }}
        >
          <p className="whitespace-nowrap text-[10px] uppercase tracking-wider text-ivory/60">
            {points[hover].fullLabel}
          </p>
          <p className="whitespace-nowrap text-sm font-medium">{formatINR(points[hover].value)}</p>
          <p className="text-[10px] font-light text-champagne">
            {points[hover].count} {points[hover].count === 1 ? 'order' : 'orders'}
          </p>
        </div>
      )}
    </div>
  )
}

export default function AdminOverview() {
  const { orders, products, updateOrderStatus } = useStore()
  const { notify } = useToast()
  const [updatingId, setUpdatingId] = useState(null)

  const stats = useMemo(() => {
    const valid = orders.filter((o) => o.status !== 'Cancelled')
    const revenue = valid.reduce((s, o) => s + Number(o.total), 0)
    const aov = valid.length ? Math.round(revenue / valid.length) : 0
    const lowStock = products.filter((p) => p.stock <= 6)

    const days = []
    for (let i = 13; i >= 0; i--) {
      const d = new Date()
      d.setHours(0, 0, 0, 0)
      d.setDate(d.getDate() - i)
      const next = new Date(d.getTime() + 86400000)
      const dayOrders = valid.filter((o) => {
        const t = new Date(o.created_at).getTime()
        return t >= d.getTime() && t < next.getTime()
      })
      days.push({
        key: d.toISOString(),
        label: new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' }).format(d),
        fullLabel: new Intl.DateTimeFormat('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
        }).format(d),
        value: dayOrders.reduce((s, o) => s + Number(o.total), 0),
        count: dayOrders.length,
      })
    }

    const statusCounts = ORDER_STATUSES.map((s) => ({
      status: s,
      count: orders.filter((o) => o.status === s).length,
    }))

    const productSales = {}
    valid.forEach((o) => {
      o.items.forEach((item) => {
        if (!productSales[item.productId]) {
          productSales[item.productId] = {
            name: item.name,
            image: item.image,
            units: 0,
            revenue: 0,
          }
        }
        productSales[item.productId].units += item.quantity
        productSales[item.productId].revenue += item.price * item.quantity
      })
    })
    const topProducts = Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4)

    return { revenue, orderCount: orders.length, aov, lowStock, days, statusCounts, topProducts }
  }, [orders, products])

  const maxProductRevenue = Math.max(...stats.topProducts.map((p) => p.revenue), 1)

  const handleStatusChange = async (orderId, status) => {
    setUpdatingId(orderId)
    try {
      await updateOrderStatus(orderId, status)
      notify(`Order updated to ${status}`, 'success')
    } catch (err) {
      notify('Failed to update order', 'error', err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const kpis = [
    {
      label: 'Total Revenue',
      value: formatINR(stats.revenue),
      sub: `${stats.orderCount} orders · excl. cancelled`,
      icon: IndianRupee,
    },
    {
      label: 'Total Orders',
      value: stats.orderCount,
      sub: `${orders.filter((o) => ['Pending', 'Confirmed', 'Packed'].includes(o.status)).length} awaiting dispatch`,
      icon: ShoppingBag,
    },
    {
      label: 'Avg. Order Value',
      value: formatINR(stats.aov),
      sub: 'Across all paid & COD orders',
      icon: TrendingUp,
    },
    {
      label: 'Low Stock Pieces',
      value: stats.lowStock.length,
      sub: 'Pieces with 6 or fewer in atelier',
      icon: AlertTriangle,
      warn: stats.lowStock.length > 0,
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="border border-espresso/8 bg-white p-5 shadow-[0_2px_12px_-6px_rgba(30,26,22,0.06)]"
          >
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-wide2 text-taupe">{kpi.label}</p>
              <span
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full',
                  kpi.warn ? 'bg-amber-50 text-amber-700' : 'bg-cream text-gold-dark'
                )}
              >
                <kpi.icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 font-display text-[32px] font-semibold leading-none">{kpi.value}</p>
            <p className="mt-2 text-xs font-light text-taupe">{kpi.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="border border-espresso/8 bg-white p-6 xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-medium">Revenue — Last 14 Days</h2>
              <p className="text-xs font-light text-taupe">Hover over any day for order details</p>
            </div>
            <span className="bg-cream px-3 py-1 text-[11px] font-medium text-gold-dark">
              Live from Supabase
            </span>
          </div>
          <div className="mt-5">
            <RevenueChart data={stats.days} />
          </div>

          <div className="mt-5 border-t border-espresso/8 pt-5">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-wide2 text-taupe">
              Fulfilment Pipeline
            </p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
              {stats.statusCounts.map((s) => (
                <Link
                  key={s.status}
                  to={`/admin/orders?status=${s.status}`}
                  className="group border border-espresso/8 bg-ivory/60 p-2.5 transition hover:border-gold/40"
                >
                  <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-taupe">
                    <span className={cn('h-1.5 w-1.5 rounded-full', STATUS_DOT[s.status])} />
                    {s.status}
                  </span>
                  <p className="mt-1 font-display text-2xl font-semibold">{s.count}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-espresso/8 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-medium">Top Pieces</h2>
            <Package className="h-4 w-4 text-gold" />
          </div>
          <div className="mt-5 space-y-5">
            {stats.topProducts.length === 0 ? (
              <p className="text-sm font-light text-taupe">Orders placed will rank your bestsellers here.</p>
            ) : (
              stats.topProducts.map((p) => (
                <div key={p.name}>
                  <div className="flex items-center gap-3">
                    <img src={assetUrl(p.image)} alt={p.name} className="h-11 w-11 bg-cream object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      <p className="text-[11px] font-light text-taupe">{p.units} sold</p>
                    </div>
                    <p className="text-xs font-medium">{formatINR(p.revenue)}</p>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-cream">
                    <motion.div
                      className="h-full bg-gold"
                      initial={{ width: 0 }}
                      animate={{ width: `${(p.revenue / maxProductRevenue) * 100}%` }}
                      transition={{ duration: 0.8 }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>

          {stats.lowStock.length > 0 && (
            <div className="mt-7 border-t border-espresso/8 pt-5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-medium uppercase tracking-wide2 text-amber-800">
                  Restock Attention
                </p>
                <Link to="/admin/products" className="text-[11px] text-gold-dark underline underline-offset-2">
                  Manage
                </Link>
              </div>
              <div className="mt-3 space-y-2">
                {stats.lowStock.slice(0, 3).map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-xs">
                    <span className="truncate pr-2 font-light">{p.name}</span>
                    <span
                      className={cn(
                        'shrink-0 px-2 py-0.5 text-[10px] font-medium',
                        p.stock === 0 ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-800'
                      )}
                    >
                      {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border border-espresso/8 bg-white">
        <div className="flex items-center justify-between border-b border-espresso/8 px-6 py-4">
          <h2 className="font-display text-2xl font-medium">Recent Orders</h2>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-gold-dark"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-ivory/70 text-[10.5px] uppercase tracking-wide2 text-taupe">
              <tr>
                <th className="px-6 py-3 font-medium">Order</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Placed</th>
                <th className="px-6 py-3 font-medium">Total</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/6">
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id} className="transition hover:bg-ivory/60">
                  <td className="px-6 py-3.5 font-medium">{o.order_number}</td>
                  <td className="px-6 py-3.5">
                    <p className="font-medium">{o.customer_name}</p>
                    <p className="text-xs font-light text-taupe">{o.shipping_address?.city}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs font-light text-taupe">{timeAgo(o.created_at)}</td>
                  <td className="px-6 py-3.5 font-medium">{formatINR(o.total)}</td>
                  <td className="px-6 py-3.5">
                    <div className="relative inline-block">
                      <select
                        value={o.status}
                        disabled={updatingId === o.id}
                        onChange={(e) => handleStatusChange(o.id, e.target.value)}
                        className={cn(
                          'cursor-pointer appearance-none border py-1.5 pl-3 pr-7 text-[11px] font-medium uppercase tracking-wider focus:outline-none',
                          STATUS_STYLES[o.status]
                        )}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
