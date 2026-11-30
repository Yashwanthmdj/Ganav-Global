import { FormEvent, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/auth'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/seo/Seo'

export function AdminLoginPage() {
  const auth = useAuth()
  const navigate = useNavigate()
  const client = supabase
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  if (!client) {
    return (
      <main className="shell max-w-xl py-24">
        <Seo path="/admin/login" title="Admin sign in" description="Administration sign in." noIndex />
        <h1 className="font-display text-4xl">Connect Supabase first.</h1>
        <p className="mt-4 text-sm leading-relaxed text-forest/75">
          Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, apply supabase/schema.sql, create a user, and set that user’s role to admin. The service-role key stays on the server.
        </p>
      </main>
    )
  }

  if (auth.ready && auth.isAdmin) return <Navigate to="/admin" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setPending(true)
    setError('')
    const { data, error: signError } = await client.auth.signInWithPassword({ email, password })
    if (signError || !data.user) {
      setPending(false)
      setError('The email or password was not accepted.')
      return
    }
    const { data: profile } = await client.from('profiles').select('role').eq('id', data.user.id).maybeSingle()
    if (profile?.role !== 'admin') {
      await client.auth.signOut()
      setPending(false)
      setError('This account is not authorised for administration.')
      return
    }
    navigate('/admin')
  }

  return (
    <main className="shell flex min-h-screen max-w-md flex-col justify-center py-16">
      <Seo path="/admin/login" title="Admin sign in" description="Administration sign in." noIndex />
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold">Administration</p>
      <h1 className="mt-3 font-display text-4xl">Sign in</h1>
      <form className="mt-8 grid gap-5" onSubmit={submit}>
        <label>
          <span className="label">Email</span>
          <input className="field" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          <span className="label">Password</span>
          <input className="field" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </label>
        {error && <p className="text-sm text-[#8C3A32]">{error}</p>}
        <Button type="submit" disabled={pending}>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </main>
  )
}
