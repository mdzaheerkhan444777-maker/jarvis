import { useMemo, useState } from 'react'
import {
  Check,
  Gem,
  Loader2,
  Minus,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from 'lucide-react'
import Modal from '../../components/Modal'
import { useStore } from '../../context/StoreContext'
import { useToast } from '../../context/ToastContext'
import { CATEGORIES } from '../../data/products'
import { BANGLE_SIZES, cn, formatINR, assetUrl } from '../../lib/utils'

const PRESET_IMAGES = [
  '/images/products/aurelia.jpg',
  '/images/products/celestine.jpg',
  '/images/products/noor-pearl.jpg',
  '/images/products/mehr-enamel.jpg',
  '/images/products/zohra-kundan.jpg',
  '/images/products/serene-tennis.jpg',
  '/images/products/velour-stack.jpg',
  '/images/products/rumi-carved.jpg',
]

const EMPTY_PRODUCT = {
  name: '',
  subtitle: '',
  description: '',
  price: 45000,
  compare_at_price: '',
  category: 'Signature Gold',
  material: '22K Hallmarked Yellow Gold',
  image: '/images/products/aurelia.jpg',
  badge: 'New',
  rating: 5.0,
  reviews_count: 0,
  stock: 10,
  is_featured: false,
  sizes: ['2.4', '2.6', '2.8'],
}

function ProductFormModal({ open, onClose, initial }) {
  const isEdit = Boolean(initial?.id)
  const [form, setForm] = useState(initial ? { ...initial } : { ...EMPTY_PRODUCT })
  const [saving, setSaving] = useState(false)
  const { saveProduct } = useStore()
  const { notify } = useToast()

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const toggleSize = (s) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(s) ? f.sizes.filter((x) => x !== s) : [...f.sizes, s],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return notify('Please enter a product name', 'error')
    if (form.sizes.length === 0) return notify('Select at least one bangle size', 'error')
    setSaving(true)
    try {
      await saveProduct(form)
      notify(isEdit ? 'Piece updated in collection' : 'New piece added to collection', 'success')
      onClose()
    } catch (err) {
      notify('Could not save product', 'error', err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose} maxWidth="max-w-5xl">
      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12">
        <div className="p-6 sm:p-8 lg:col-span-7">
          <p className="eyebrow">{isEdit ? 'Edit Piece' : 'New Creation'}</p>
          <h2 className="mt-1 font-display text-3xl font-medium">
            {isEdit ? form.name : 'Add to the Collection'}
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label-luxe">Piece Name *</label>
              <input
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                className="input-luxe"
                placeholder="e.g. Solstice Gold Kada"
                required
              />
            </div>
            <div>
              <label className="label-luxe">Subtitle</label>
              <input
                value={form.subtitle}
                onChange={(e) => set('subtitle', e.target.value)}
                className="input-luxe"
                placeholder="The Sculpted Classic"
              />
            </div>
            <div>
              <label className="label-luxe">Category</label>
              <select
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className="input-luxe"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label-luxe">Material & Purity</label>
              <input
                value={form.material}
                onChange={(e) => set('material', e.target.value)}
                className="input-luxe"
                placeholder="22K Hallmarked Yellow Gold"
              />
            </div>
            <div>
              <label className="label-luxe">Price (₹) *</label>
              <input
                type="number"
                min={1}
                value={form.price}
                onChange={(e) => set('price', e.target.value)}
                className="input-luxe"
                required
              />
            </div>
            <div>
              <label className="label-luxe">Compare-at Price (₹)</label>
              <input
                type="number"
                min={0}
                value={form.compare_at_price ?? ''}
                onChange={(e) => set('compare_at_price', e.target.value)}
                className="input-luxe"
                placeholder="Optional"
              />
            </div>
            <div>
              <label className="label-luxe">Atelier Stock</label>
              <input
                type="number"
                min={0}
                value={form.stock}
                onChange={(e) => set('stock', e.target.value)}
                className="input-luxe"
              />
            </div>
            <div>
              <label className="label-luxe">Badge</label>
              <select
                value={form.badge || ''}
                onChange={(e) => set('badge', e.target.value || null)}
                className="input-luxe"
              >
                <option value="">None</option>
                <option value="New">New</option>
                <option value="Bestseller">Bestseller</option>
                <option value="Atelier Pick">Atelier Pick</option>
                <option value="Limited">Limited</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="label-luxe">Available Bangle Sizes</label>
              <div className="flex flex-wrap gap-2">
                {BANGLE_SIZES.map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    onClick={() => toggleSize(s.size)}
                    className={cn(
                      'border px-4 py-2 text-xs font-medium transition',
                      form.sizes.includes(s.size)
                        ? 'border-espresso bg-espresso text-ivory'
                        : 'border-espresso/15 bg-white hover:border-espresso/40'
                    )}
                  >
                    {s.size}
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="label-luxe">Description</label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                className="input-luxe resize-none"
                placeholder="Tell the story of this piece…"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-3 sm:col-span-2">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => set('is_featured', e.target.checked)}
                className="h-4 w-4 accent-gold"
              />
              <span className="text-sm">Feature on homepage Curated Edit</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col bg-cream/60 p-6 sm:p-8 lg:col-span-5">
          <p className="eyebrow">Photography</p>
          <div className="mt-4 aspect-square overflow-hidden bg-sand">
            <img src={assetUrl(form.image)} alt="Preview" className="h-full w-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-2">
            {PRESET_IMAGES.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => set('image', src)}
                className={cn(
                  'relative aspect-square overflow-hidden border-2 transition',
                  form.image === src ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'
                )}
              >
                <img src={assetUrl(src)} alt="" className="h-full w-full object-cover" />
                {form.image === src && (
                  <span className="absolute inset-0 flex items-center justify-center bg-espresso/30">
                    <Check className="h-4 w-4 text-white" />
                  </span>
                )}
              </button>
            ))}
          </div>
          <label className="label-luxe mt-4">Or custom image URL</label>
          <input
            value={form.image}
            onChange={(e) => set('image', e.target.value)}
            className="input-luxe !py-2.5 text-xs"
          />

          <div className="mt-4 border border-espresso/10 bg-white p-4">
            <p className="text-[10px] uppercase tracking-wide2 text-taupe">Live Storefront Preview</p>
            <p className="mt-1 font-display text-xl font-medium">{form.name || 'Untitled Piece'}</p>
            <p className="text-xs font-light text-taupe">{form.material}</p>
            <p className="mt-1.5 text-sm font-medium">{formatINR(form.price)}</p>
          </div>

          <div className="mt-auto flex gap-3 pt-6">
            <button type="button" onClick={onClose} className="btn-outline flex-1 !px-4">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary flex-1 !px-4">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : isEdit ? 'Save Changes' : 'Publish Piece'}
            </button>
          </div>
        </div>
      </form>
    </Modal>
  )
}

export default function AdminProducts() {
  const { products, saveProduct, deleteProduct } = useStore()
  const { notify } = useToast()
  const [query, setQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [busyId, setBusyId] = useState(null)

  const filtered = useMemo(() => {
    if (!query.trim()) return products
    const q = query.toLowerCase()
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    )
  }, [products, query])

  const adjustStock = async (product, delta) => {
    const nextStock = Math.max(0, Number(product.stock) + delta)
    setBusyId(product.id)
    try {
      await saveProduct({ ...product, stock: nextStock })
    } catch (err) {
      notify('Could not update stock', 'error', err.message)
    } finally {
      setBusyId(null)
    }
  }

  const toggleFeatured = async (product) => {
    setBusyId(product.id)
    try {
      await saveProduct({ ...product, is_featured: !product.is_featured })
      notify(product.is_featured ? 'Removed from Curated Edit' : 'Featured on homepage', 'success')
    } catch (err) {
      notify('Update failed', 'error', err.message)
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async () => {
    if (!confirmDelete) return
    setBusyId(confirmDelete.id)
    try {
      await deleteProduct(confirmDelete.id)
      notify(`${confirmDelete.name} removed`, 'info')
      setConfirmDelete(null)
    } catch (err) {
      notify('Could not delete', 'error', err.message)
    } finally {
      setBusyId(null)
    }
  }

  const totalUnits = products.reduce((s, p) => s + Number(p.stock), 0)
  const lowCount = products.filter((p) => p.stock <= 6).length

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-espresso/8 bg-white p-5">
          <p className="text-[11px] uppercase tracking-wide2 text-taupe">Active Pieces</p>
          <p className="mt-2 font-display text-3xl font-semibold">{products.length}</p>
        </div>
        <div className="border border-espresso/8 bg-white p-5">
          <p className="text-[11px] uppercase tracking-wide2 text-taupe">Units in Atelier</p>
          <p className="mt-2 font-display text-3xl font-semibold">{totalUnits}</p>
        </div>
        <div className="border border-espresso/8 bg-white p-5">
          <p className="text-[11px] uppercase tracking-wide2 text-taupe">Low / Out of Stock</p>
          <p className="mt-2 font-display text-3xl font-semibold text-amber-800">{lowCount}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces or categories…"
            className="w-full border border-espresso/12 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <button
          onClick={() => {
            setEditing(null)
            setModalOpen(true)
          }}
          className="btn-primary !py-3"
        >
          <Plus className="h-4 w-4" /> Add New Piece
        </button>
      </div>

      <div className="border border-espresso/8 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-espresso/8 bg-ivory/70 text-[10.5px] uppercase tracking-wide2 text-taupe">
              <tr>
                <th className="px-5 py-3.5 font-medium">Piece</th>
                <th className="px-5 py-3.5 font-medium">Category</th>
                <th className="px-5 py-3.5 font-medium">Price</th>
                <th className="px-5 py-3.5 font-medium">Stock</th>
                <th className="px-5 py-3.5 font-medium">Featured</th>
                <th className="px-5 py-3.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-espresso/6">
              {filtered.map((p) => (
                <tr key={p.id} className="transition hover:bg-ivory/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <img src={assetUrl(p.image)} alt={p.name} className="h-12 w-12 bg-cream object-cover" />
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-xs font-light text-taupe">{p.material}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-xs">{p.category}</td>
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{formatINR(p.price)}</p>
                    {p.compare_at_price && (
                      <p className="text-[11px] font-light text-taupe line-through">
                        {formatINR(p.compare_at_price)}
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center border border-espresso/12">
                        <button
                          disabled={busyId === p.id || p.stock <= 0}
                          onClick={() => adjustStock(p, -1)}
                          className="flex h-7 w-7 items-center justify-center hover:bg-cream disabled:opacity-30"
                          aria-label="Decrease stock"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium">{p.stock}</span>
                        <button
                          disabled={busyId === p.id}
                          onClick={() => adjustStock(p, 1)}
                          className="flex h-7 w-7 items-center justify-center hover:bg-cream"
                          aria-label="Increase stock"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      {p.stock <= 6 && (
                        <span
                          className={cn(
                            'px-2 py-0.5 text-[10px] font-medium',
                            p.stock === 0 ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-800'
                          )}
                        >
                          {p.stock === 0 ? 'Out' : 'Low'}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      disabled={busyId === p.id}
                      onClick={() => toggleFeatured(p)}
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-full transition',
                        p.is_featured ? 'bg-gold/15 text-gold' : 'text-espresso/25 hover:bg-cream hover:text-gold'
                      )}
                      aria-label="Toggle featured"
                    >
                      <Star className={cn('h-4 w-4', p.is_featured && 'fill-gold')} />
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setEditing(p)
                          setModalOpen(true)
                        }}
                        className="flex h-8 w-8 items-center justify-center border border-espresso/10 transition hover:border-gold hover:text-gold-dark"
                        aria-label={`Edit ${p.name}`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(p)}
                        className="flex h-8 w-8 items-center justify-center border border-espresso/10 text-taupe transition hover:border-rose-300 hover:text-rose-600"
                        aria-label={`Delete ${p.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <Gem className="mx-auto h-8 w-8 text-gold" />
            <p className="mt-3 text-sm font-light text-taupe">No pieces match “{query}”.</p>
          </div>
        )}
      </div>

      {modalOpen && (
        <ProductFormModal
          key={editing?.id || 'new'}
          open={modalOpen}
          initial={editing}
          onClose={() => setModalOpen(false)}
        />
      )}

      <Modal open={Boolean(confirmDelete)} onClose={() => setConfirmDelete(null)} maxWidth="max-w-md">
        <div className="p-7 text-center">
          <Trash2 className="mx-auto h-8 w-8 text-rose-500" strokeWidth={1.4} />
          <h3 className="mt-4 font-display text-2xl font-medium">Remove {confirmDelete?.name}?</h3>
          <p className="mt-2 text-sm font-light text-taupe">
            This piece will no longer appear in the storefront. Existing order records are preserved.
          </p>
          <div className="mt-6 flex gap-3">
            <button onClick={() => setConfirmDelete(null)} className="btn-outline flex-1 !px-4">
              Keep Piece
            </button>
            <button
              onClick={handleDelete}
              disabled={Boolean(busyId)}
              className="flex-1 bg-rose-600 px-4 py-4 text-[12px] font-medium uppercase tracking-wide2 text-white transition hover:bg-rose-700"
            >
              Remove
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
