import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

export function AdminDashboardPage() {
  const [counts, setCounts] = useState({ products: 0, inquiries: 0, certificates: 0 })
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) return
    Promise.all([
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('inquiries').select('id', { count: 'exact', head: true }).eq('status', 'new'),
      supabase.from('certificates').select('id', { count: 'exact', head: true }).neq('status', 'verified'),
    ]).then(([products, inquiries, certificates]) => {
      if (products.error || inquiries.error || certificates.error) {
        setError('The tables are not ready. Apply supabase/schema.sql in the Supabase SQL editor.')
        return
      }
      setCounts({
        products: products.count || 0,
        inquiries: inquiries.count || 0,
        certificates: certificates.count || 0,
      })
    })
  }, [])

  return (
    <div>
      <h1 className="font-display text-4xl">Overview</h1>
      {error ? (
        <p className="mt-6 max-w-xl text-sm text-[#8C3A32]">{error}</p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ['Products', counts.products, '/admin/products'],
            ['New inquiries', counts.inquiries, '/admin/inquiries'],
            ['Certificates not verified', counts.certificates, '/admin/certificates'],
          ].map(([label, value, to]) => (
            <Link key={String(label)} to={String(to)} className="border border-forest/10 p-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-mute">{label}</p>
              <p className="mt-3 font-display text-4xl">{value}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
