import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { brand } from '@/config/brand'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/lib/auth'
import { Seo } from '@/components/seo/Seo'

const links = [
  ['Overview', '/admin'],
  ['Products', '/admin/products'],
  ['Certificates', '/admin/certificates'],
  ['Documents', '/admin/documents'],
  ['Inquiries', '/admin/inquiries'],
  ['Settings', '/admin/settings'],
]

export function AdminGate() {
  const auth = useAuth()
  if (!auth.configured) return <Navigate to="/admin/login" replace />
  if (!auth.ready || (auth.session && auth.role === null)) {
    return <main className="shell py-24 text-sm">Checking access…</main>
  }
  if (!auth.isAdmin) return <Navigate to="/admin/login" replace />
  return <Outlet />
}

export function AdminLayout() {
  const navigate = useNavigate()
  const signOut = async () => {
    await supabase?.auth.signOut()
    navigate('/admin/login')
  }
  return (
    <div className="min-h-screen bg-ivory md:grid md:grid-cols-[16rem_1fr]">
      <Seo path="/admin" title="Administration" description="Private administration." noIndex />
      <aside className="bg-ink px-6 py-8 text-ivory">
        <p className="font-display text-sm tracking-[0.16em]">{brand.name.toUpperCase()}</p>
        <p className="mt-1 text-[10px] tracking-[0.2em] text-gold">ADMINISTRATION</p>
        <nav className="mt-10 flex flex-col gap-3 text-sm" aria-label="Administration">
          {links.map(([label, to]) => (
            <Link key={to} to={to} className="text-ivory/80 hover:text-ivory">
              {label}
            </Link>
          ))}
        </nav>
        <button type="button" className="mt-10 text-xs uppercase tracking-[0.16em] text-ivory/60" onClick={signOut}>
          Sign out
        </button>
        <Link to="/" className="mt-4 block text-xs uppercase tracking-[0.16em] text-ivory/60">
          View site
        </Link>
      </aside>
      <div className="px-6 py-8 md:px-10">
        <Outlet />
      </div>
    </div>
  )
}
