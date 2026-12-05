import { useMemo, useState } from 'react'
import { Crown, Search, Users } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { STATUS_STYLES, cn, formatDate, formatINR } from '../../lib/utils'

export default function AdminCustomers() {
  const { profiles, orders } = useStore()
  const [query, setQuery] = useState('')

  const clients = useMemo(() => {
    const map = new Map()

    profiles
      .filter((p) => p.role !== 'admin')
      .forEach((p) => {
        map.set(p.id, {
          id: p.id,
          name: p.full_name || 'VIONA Patron',
          email: '',
          phone: p.phone || '',
          joined: p.created_at,
          orderCount: 0,
          spend: 0,
          lastStatus: null,
          lastOrderAt: null,
        })
      })

    orders.forEach((o) => {
      const key = o.user_id || o.customer_email
      const existing =
        map.get(key) ||
        [...map.values()].find((c) => c.email && c.email === o.customer_email) || {
          id: key,
          name: o.customer_name,
          email: o.customer_email,
          phone: o.customer_phone || '',
          joined: o.created_at,
          orderCount: 0,
          spend: 0,
          lastStatus: null,
          lastOrderAt: null,
        }
      existing.email = existing.email || o.customer_email
      existing.phone = existing.phone || o.customer_phone || ''
      existing.orderCount += 1
      if (o.status !== 'Cancelled') existing.spend += Number(o.total)
      if (!existing.lastOrderAt || new Date(o.created_at) > new Date(existing.lastOrderAt)) {
        existing.lastOrderAt = o.created_at
        existing.lastStatus = o.status
      }
      map.set(key, existing)
    })

    let list = [...map.values()].sort((a, b) => b.spend - a.spend)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q)
      )
    }
    return list
  }, [profiles, orders, query])

  const repeatClients = clients.filter((c) => c.orderCount > 1).length

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-espresso/8 bg-white p-5">
          <p className="text-[11px] uppercase tracking-wide2 text-taupe">Total Patrons</p>
          <p className="mt-2 font-display text-3xl font-semibold">{clients.length}</p>
        </div>
        <div className="border border-espresso/8 bg-white p-5">
          <p className="text-[11px] uppercase tracking-wide2 text-taupe">Repeat Patrons</p>
          <p className="mt-2 font-display text-3xl font-semibold">{repeatClients}</p>
        </div>
        <div className="border border-espresso/8 bg-white p-5">
          <p className="text-[11px] uppercase tracking-wide2 text-taupe">Top Patron Spend</p>
          <p className="mt-2 font-display text-3xl font-semibold">
            {formatINR(clients[0]?.spend || 0)}
          </p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patrons by name, email, phone…"
          className="w-full border border-espresso/12 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      <div className="border border-espresso/8 bg-white">
        {clients.length === 0 ? (
          <div className="py-20 text-center">
            <Users className="mx-auto h-8 w-8 text-gold" strokeWidth={1.3} />
            <p className="mt-3 font-display text-2xl">No patrons found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-espresso/8 bg-ivory/70 text-[10.5px] uppercase tracking-wide2 text-taupe">
                <tr>
                  <th className="px-5 py-3.5 font-medium">Patron</th>
                  <th className="px-5 py-3.5 font-medium">Contact</th>
                  <th className="px-5 py-3.5 font-medium">Orders</th>
                  <th className="px-5 py-3.5 font-medium">Lifetime Spend</th>
                  <th className="px-5 py-3.5 font-medium">Latest Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso/6">
                {clients.map((c, idx) => (
                  <tr key={c.id} className="transition hover:bg-ivory/60">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream font-display text-base text-gold-dark">
                          {c.name.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <p className="flex items-center gap-1.5 font-medium">
                            {c.name}
                            {idx === 0 && c.spend > 0 && <Crown className="h-3.5 w-3.5 text-gold" />}
                          </p>
                          <p className="text-[11px] font-light text-taupe">
                            Since {formatDate(c.joined, { month: 'short', year: 'numeric', day: undefined })}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs">{c.email || '—'}</p>
                      <p className="text-[11px] font-light text-taupe">{c.phone || 'No phone'}</p>
                    </td>
                    <td className="px-5 py-4 font-medium">{c.orderCount}</td>
                    <td className="px-5 py-4 font-medium">{formatINR(c.spend)}</td>
                    <td className="px-5 py-4">
                      {c.lastStatus ? (
                        <span
                          className={cn(
                            'inline-block border px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-wider',
                            STATUS_STYLES[c.lastStatus]
                          )}
                        >
                          {c.lastStatus}
                        </span>
                      ) : (
                        <span className="text-xs font-light text-taupe">No orders yet</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
