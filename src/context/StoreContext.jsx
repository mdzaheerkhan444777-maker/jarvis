import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { FALLBACK_PRODUCTS } from '../data/products'
import { useAuth } from './AuthContext'
import { useToast } from './ToastContext'
import { slugify } from '../lib/utils'

const StoreContext = createContext(null)

const CART_KEY = 'viona_cart_v1'
const WISHLIST_KEY = 'viona_wishlist_v1'
const GIFT_KEY = 'viona_gift_wrap_v1'
const LOCAL_ORDERS_KEY = 'viona_local_orders_v1'
export const GIFT_WRAP_PRICE = 500
export const FREE_SHIPPING_THRESHOLD = 25000

function readStorage(key, fallback) {
  try {
    const val = localStorage.getItem(key)
    return val ? JSON.parse(val) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const { user, profile, isAdmin, displayName } = useAuth()
  const { notify } = useToast()

  const [products, setProducts] = useState(FALLBACK_PRODUCTS)
  const [productsLoading, setProductsLoading] = useState(true)
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []))
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []))
  const [giftWrap, setGiftWrap] = useState(() => readStorage(GIFT_KEY, false))
  const [cartOpen, setCartOpen] = useState(false)
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)
  const [profiles, setProfiles] = useState([])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    localStorage.setItem(GIFT_KEY, JSON.stringify(giftWrap))
  }, [giftWrap])

  const refreshProducts = useCallback(async () => {
    if (!isSupabaseConfigured) {
      const local = readStorage('viona_local_products_v1', null)
      setProducts(local || FALLBACK_PRODUCTS)
      setProductsLoading(false)
      return
    }
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: true })
      if (error) throw error
      if (data && data.length > 0) {
        setProducts(
          data.map((p) => ({
            ...p,
            rating: Number(p.rating),
            price: Number(p.price),
            compare_at_price: p.compare_at_price ? Number(p.compare_at_price) : null,
          }))
        )
      }
    } catch (err) {
      console.warn('Using local catalog fallback:', err.message)
    } finally {
      setProductsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshProducts()
  }, [refreshProducts])

  const refreshOrders = useCallback(async () => {
    if (!user) {
      setOrders([])
      return
    }
    setOrdersLoading(true)
    if (!isSupabaseConfigured) {
      const all = readStorage(LOCAL_ORDERS_KEY, [])
      setOrders(isAdmin ? all : all.filter((o) => o.user_id === user.id))
      setOrdersLoading(false)
      return
    }
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) throw error
      setOrders(data || [])
    } catch (err) {
      console.warn('Could not load orders:', err.message)
    } finally {
      setOrdersLoading(false)
    }
  }, [user, isAdmin])

  const refreshProfiles = useCallback(async () => {
    if (!isAdmin || !isSupabaseConfigured) return
    try {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })
      setProfiles(data || [])
    } catch {
      /* ignore */
    }
  }, [isAdmin])

  useEffect(() => {
    refreshOrders()
    if (isAdmin) refreshProfiles()
  }, [refreshOrders, refreshProfiles, isAdmin])

  const addToCart = useCallback(
    (product, size, quantity = 1, openDrawer = true) => {
      const chosenSize = size || product.sizes?.[0] || '2.6'
      if (product.stock <= 0) {
        notify('This piece is currently reserved', 'info', 'Join the waitlist via our concierge.')
        return
      }
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.productId === product.id && i.size === chosenSize
        )
        if (idx > -1) {
          const next = [...prev]
          next[idx] = {
            ...next[idx],
            quantity: Math.min(next[idx].quantity + quantity, Math.max(product.stock, 1), 10),
          }
          return next
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            image: product.image,
            price: Number(product.price),
            size: chosenSize,
            quantity: Math.min(quantity, Math.max(product.stock, 1)),
          },
        ]
      })
      notify(`${product.name} added to your bag`, 'success', `Size ${chosenSize}`)
      if (openDrawer) setCartOpen(true)
    },
    [notify]
  )

  const updateQty = useCallback((productId, size, quantity) => {
    setCart((prev) =>
      quantity <= 0
        ? prev.filter((i) => !(i.productId === productId && i.size === size))
        : prev.map((i) =>
            i.productId === productId && i.size === size
              ? { ...i, quantity: Math.min(quantity, 10) }
              : i
          )
    )
  }, [])

  const removeFromCart = useCallback((productId, size) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.size === size)))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
    setGiftWrap(false)
  }, [])

  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId)
        if (!exists) notify('Saved to your wishlist', 'success')
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId]
      })
    },
    [notify]
  )

  const placeOrder = useCallback(
    async ({ shippingAddress, paymentMethod, phone }) => {
      if (!user) throw new Error('Please sign in to place your order.')
      if (cart.length === 0) throw new Error('Your bag is empty.')

      const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
      const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 350
      const giftCharge = giftWrap ? GIFT_WRAP_PRICE : 0
      const total = subtotal + shipping + giftCharge

      let orderNumber = `VN-${Math.floor(1000 + Math.random() * 9000)}`
      if (isSupabaseConfigured) {
        const { data: latest } = await supabase
          .from('orders')
          .select('order_number')
          .order('created_at', { ascending: false })
          .limit(50)
        const nums = (latest || [])
          .map((o) => parseInt(String(o.order_number).replace(/\D/g, ''), 10))
          .filter(Boolean)
        const nextNum = Math.max(1006, ...nums) + 1
        orderNumber = `VN-${nextNum}`
      }

      const payload = {
        order_number: orderNumber,
        user_id: user.id,
        customer_name: shippingAddress.fullName || displayName,
        customer_email: user.email,
        customer_phone: phone || profile?.phone || '',
        shipping_address: {
          line1: shippingAddress.line1,
          line2: shippingAddress.line2 || '',
          city: shippingAddress.city,
          state: shippingAddress.state,
          pincode: shippingAddress.pincode,
        },
        items: cart,
        subtotal,
        shipping,
        gift_wrap: giftWrap,
        total,
        status: paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Confirmed',
        payment_method: paymentMethod,
      }

      let created
      if (isSupabaseConfigured) {
        const { data, error } = await supabase.from('orders').insert(payload).select().single()
        if (error) throw error
        created = data
        if (phone && phone !== profile?.phone) {
          await supabase.from('profiles').update({ phone }).eq('id', user.id)
        }
      } else {
        created = { ...payload, id: crypto.randomUUID(), created_at: new Date().toISOString() }
        const all = readStorage(LOCAL_ORDERS_KEY, [])
        localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify([created, ...all]))
      }

      clearCart()
      setOrders((prev) => [created, ...prev])
      return created
    },
    [user, cart, giftWrap, displayName, profile, clearCart]
  )

  const updateOrderStatus = useCallback(
    async (orderId, status) => {
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('orders')
          .update({ status })
          .eq('id', orderId)
          .select()
          .single()
        if (error) throw error
        setOrders((prev) => prev.map((o) => (o.id === orderId ? data : o)))
        return data
      }
      const all = readStorage(LOCAL_ORDERS_KEY, []).map((o) =>
        o.id === orderId ? { ...o, status } : o
      )
      localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(all))
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
    },
    []
  )

  const saveProduct = useCallback(
    async (product) => {
      const normalized = {
        ...product,
        id: product.id || slugify(product.name),
        price: Number(product.price),
        compare_at_price: product.compare_at_price ? Number(product.compare_at_price) : null,
        stock: Number(product.stock),
        rating: Number(product.rating || 5.0),
        reviews_count: Number(product.reviews_count || 0),
        badge: product.badge || null,
        sizes: Array.isArray(product.sizes) ? product.sizes : ['2.4', '2.6', '2.8'],
      }
      if (isSupabaseConfigured) {
        const { created_at, ...rest } = normalized
        const { data, error } = await supabase.from('products').upsert(rest).select().single()
        if (error) throw error
        await refreshProducts()
        return data
      }
      const local = readStorage('viona_local_products_v1', FALLBACK_PRODUCTS)
      const exists = local.some((p) => p.id === normalized.id)
      const next = exists
        ? local.map((p) => (p.id === normalized.id ? normalized : p))
        : [...local, normalized]
      localStorage.setItem('viona_local_products_v1', JSON.stringify(next))
      setProducts(next)
      return normalized
    },
    [refreshProducts]
  )

  const deleteProduct = useCallback(async (productId) => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('products').delete().eq('id', productId)
      if (error) throw error
      setProducts((prev) => prev.filter((p) => p.id !== productId))
      return
    }
    const local = readStorage('viona_local_products_v1', FALLBACK_PRODUCTS).filter(
      (p) => p.id !== productId
    )
    localStorage.setItem('viona_local_products_v1', JSON.stringify(local))
    setProducts(local)
  }, [])

  const getProductById = useCallback(
    (id) => products.find((p) => p.id === id),
    [products]
  )

  const totals = useMemo(() => {
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 350
    const giftCharge = giftWrap ? GIFT_WRAP_PRICE : 0
    const count = cart.reduce((sum, i) => sum + i.quantity, 0)
    return { subtotal, shipping, giftCharge, total: subtotal + shipping + giftCharge, count }
  }, [cart, giftWrap])

  const value = {
    products,
    productsLoading,
    refreshProducts,
    getProductById,
    cart,
    cartOpen,
    setCartOpen,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    giftWrap,
    setGiftWrap,
    wishlist,
    toggleWishlist,
    orders,
    ordersLoading,
    refreshOrders,
    placeOrder,
    updateOrderStatus,
    saveProduct,
    deleteProduct,
    profiles,
    refreshProfiles,
    ...totals,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
