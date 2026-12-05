import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const AuthContext = createContext(null)

const LOCAL_USERS_KEY = 'viona_local_users'
const LOCAL_SESSION_KEY = 'viona_local_session'

const DEFAULT_LOCAL_USERS = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    email: 'admin@viona.in',
    password: 'Viona@123',
    full_name: 'Viona Atelier',
    role: 'admin',
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    email: 'demo@viona.in',
    password: 'Viona@123',
    full_name: 'Aisha Rahman',
    role: 'customer',
  },
]

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const user = session?.user ?? null

  const fetchProfile = useCallback(async (currentUser) => {
    if (!currentUser) {
      setProfile(null)
      return null
    }
    if (!isSupabaseConfigured) {
      const localProfile = {
        id: currentUser.id,
        full_name: currentUser.user_metadata?.full_name || currentUser.email.split('@')[0],
        role: currentUser.user_metadata?.role || 'customer',
        phone: currentUser.user_metadata?.phone || '',
      }
      setProfile(localProfile)
      return localProfile
    }
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', currentUser.id)
        .maybeSingle()

      if (error) throw error
      if (data) {
        setProfile(data)
        return data
      }
      const fallback = {
        id: currentUser.id,
        full_name: currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0],
        role: 'customer',
      }
      const { data: inserted } = await supabase
        .from('profiles')
        .upsert(fallback)
        .select()
        .single()
      const resolved = inserted || fallback
      setProfile(resolved)
      return resolved
    } catch {
      const fallback = {
        id: currentUser.id,
        full_name: currentUser.user_metadata?.full_name || currentUser.email?.split('@')[0],
        role: 'customer',
      }
      setProfile(fallback)
      return fallback
    }
  }, [])

  useEffect(() => {
    let mounted = true

    if (!isSupabaseConfigured) {
      try {
        const saved = JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null')
        if (saved && mounted) {
          setSession({ user: saved })
          setProfile({
            id: saved.id,
            full_name: saved.user_metadata.full_name,
            role: saved.user_metadata.role,
          })
        }
      } catch {
        /* ignore */
      }
      setLoading(false)
      return () => {
        mounted = false
      }
    }

    supabase.auth.getSession().then(async ({ data: { session: s } }) => {
      if (!mounted) return
      setSession(s)
      await fetchProfile(s?.user ?? null)
      if (mounted) setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, s) => {
      if (!mounted) return
      setSession(s)
      if (!s?.user) setProfile(null)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [fetchProfile])

  useEffect(() => {
    if (!loading && session?.user && isSupabaseConfigured) {
      fetchProfile(session.user)
    }
  }, [session?.user?.id, loading, fetchProfile])

  const signIn = useCallback(
    async (email, password) => {
      const cleanEmail = email.trim().toLowerCase()
      if (!isSupabaseConfigured) {
        const users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || 'null') || DEFAULT_LOCAL_USERS
        const found = users.find((u) => u.email === cleanEmail && u.password === password)
        if (!found) throw new Error('Invalid email or password')
        const localUser = {
          id: found.id,
          email: found.email,
          user_metadata: { full_name: found.full_name, role: found.role, phone: found.phone },
        }
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(localUser))
        setSession({ user: localUser })
        const p = await fetchProfile(localUser)
        return { user: localUser, profile: p }
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      })
      if (error) throw error
      setSession(data.session)
      const p = await fetchProfile(data.user)
      return { user: data.user, profile: p }
    },
    [fetchProfile]
  )

  const signUp = useCallback(
    async (email, password, fullName) => {
      const cleanEmail = email.trim().toLowerCase()
      const cleanName = fullName.trim()
      if (!isSupabaseConfigured) {
        const users = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || 'null') || DEFAULT_LOCAL_USERS
        if (users.some((u) => u.email === cleanEmail)) {
          throw new Error('An account with this email already exists. Please sign in.')
        }
        const newUser = {
          id: crypto.randomUUID(),
          email: cleanEmail,
          password,
          full_name: cleanName,
          role: 'customer',
        }
        users.push(newUser)
        localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users))
        return await signIn(cleanEmail, password)
      }

      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { full_name: cleanName } },
      })
      if (error) throw error
      if (!data.session) {
        throw new Error('Please check your inbox to confirm your email, then sign in.')
      }
      setSession(data.session)
      await supabase
        .from('profiles')
        .upsert({ id: data.user.id, full_name: cleanName })
      const p = await fetchProfile(data.user)
      return { user: data.user, profile: p }
    },
    [fetchProfile, signIn]
  )

  const updateProfile = useCallback(
    async (updates) => {
      if (!user) return null
      if (isSupabaseConfigured) {
        const { data, error } = await supabase
          .from('profiles')
          .update(updates)
          .eq('id', user.id)
          .select()
          .single()
        if (error) throw error
        setProfile(data)
        return data
      }
      const updated = { ...profile, ...updates }
      setProfile(updated)
      return updated
    },
    [user, profile]
  )

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut()
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY)
    }
    setSession(null)
    setProfile(null)
  }, [])

  const isAdmin = profile?.role === 'admin'
  const displayName =
    profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || ''

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        isAdmin,
        displayName,
        signIn,
        signUp,
        signOut,
        updateProfile,
        refreshProfile: () => fetchProfile(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
