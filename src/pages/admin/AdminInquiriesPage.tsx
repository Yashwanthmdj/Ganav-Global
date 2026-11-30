import { useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { formatStatus } from '@/lib/utils'

const statuses = ['new', 'contacted', 'sample_requested', 'quotation_sent', 'negotiation', 'converted', 'closed']

interface Inquiry {
  id: string
  reference: string
  kind: string
  full_name: string
  company_name: string
  email: string
  phone: string
  country: string
  product_name: string
  quantity: number | null
  quantity_unit: string | null
  packaging: string
  destination_country: string
  destination_port: string
  incoterm: string
  certifications: string[] | null
  request_sample: boolean
  message: string
  status: string
  created_at: string
}

function csvEscape(value: unknown) {
  const text = value == null ? '' : Array.isArray(value) ? value.join('; ') : String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export function AdminInquiriesPage() {
  const [rows, setRows] = useState<Inquiry[]>([])
  const [status, setStatus] = useState('all')
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  const load = () => {
    supabase
      ?.from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: queryError }) => {
        if (queryError) setError(queryError.message)
        else setRows((data || []) as Inquiry[])
      })
  }
  useEffect(load, [])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return rows.filter((row) => {
      const statusMatch = status === 'all' || row.status === status
      const text = `${row.reference} ${row.full_name} ${row.company_name} ${row.email} ${row.product_name}`.toLowerCase()
      return statusMatch && (!needle || text.includes(needle))
    })
  }, [rows, status, query])

  const updateStatus = async (id: string, next: string) => {
    if (!supabase) return
    await supabase.from('inquiries').update({ status: next }).eq('id', id)
    load()
  }

  const exportCsv = () => {
    const headers = ['reference', 'created_at', 'status', 'kind', 'full_name', 'company_name', 'email', 'phone', 'country', 'product_name', 'quantity', 'quantity_unit', 'packaging', 'destination_country', 'destination_port', 'incoterm', 'certifications', 'request_sample', 'message']
    const body = visible.map((row) => headers.map((header) => csvEscape(row[header as keyof Inquiry])).join(','))
    const blob = new Blob([[headers.join(','), ...body].join('\n')], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `inquiries-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl">Inquiries</h1>
        <button type="button" className="border border-forest px-4 py-2 text-[11px] uppercase tracking-[0.16em]" onClick={exportCsv}>
          Export CSV
        </button>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <select className="field sm:max-w-xs" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="all">All statuses</option>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {formatStatus(item)}
            </option>
          ))}
        </select>
        <input className="field" placeholder="Search name, company, email or reference" value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      {error && <p className="mt-4 text-sm text-[#8C3A32]">{error}</p>}
      <div className="mt-8 space-y-6">
        {visible.map((row) => (
          <article key={row.id} className="border border-forest/10 p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-display text-2xl">{row.reference}</p>
                <p className="mt-1 text-sm text-mute">
                  {row.company_name} · {row.full_name} · {row.email}
                </p>
              </div>
              <label className="text-sm">
                <span className="sr-only">Status</span>
                <select className="field" value={row.status} onChange={(event) => updateStatus(row.id, event.target.value)}>
                  {statuses.map((item) => (
                    <option key={item} value={item}>
                      {formatStatus(item)}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>Phone: {row.phone}</div>
              <div>Country: {row.country}</div>
              <div>Product: {row.product_name}</div>
              <div>
                Quantity: {row.quantity ?? '—'} {row.quantity_unit || ''}
              </div>
              <div>Destination: {row.destination_country} {row.destination_port}</div>
              <div>Incoterm: {row.incoterm}</div>
              <div>Sample: {row.request_sample ? 'Yes' : 'No'}</div>
              <div>Packaging: {row.packaging}</div>
            </dl>
            {row.message && <p className="mt-4 text-sm leading-relaxed">{row.message}</p>}
          </article>
        ))}
        {visible.length === 0 && <p className="text-sm text-mute">No inquiries match.</p>}
      </div>
    </div>
  )
}
