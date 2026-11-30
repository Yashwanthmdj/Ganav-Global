import { FormEvent, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'

interface Row {
  id?: string
  title: string
  authority: string
  registration_number: string
  issue_date: string
  expiry_date: string
  status: 'verified' | 'pending' | 'upon_request'
  file_path: string
  note: string
  sort_order: number
}

const blank = (): Row => ({
  title: '',
  authority: '',
  registration_number: '',
  issue_date: '',
  expiry_date: '',
  status: 'pending',
  file_path: '',
  note: '',
  sort_order: 1,
})

export function AdminCertificatesPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [form, setForm] = useState<Row>(blank())
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  const load = () => {
    supabase
      ?.from('certificates')
      .select('*')
      .order('sort_order')
      .then(({ data, error: queryError }) => {
        if (queryError) setError(queryError.message)
        else {
          setRows(
            (data || []).map((row) => ({
              id: row.id,
              title: row.title,
              authority: row.authority || '',
              registration_number: row.registration_number || '',
              issue_date: row.issue_date || '',
              expiry_date: row.expiry_date || '',
              status: row.status,
              file_path: row.file_path || '',
              note: row.note || '',
              sort_order: row.sort_order || 0,
            })),
          )
        }
      })
  }
  useEffect(load, [])

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setError('')
    let filePath = form.file_path
    if (file) {
      if (file.type !== 'application/pdf' || file.size > 15 * 1024 * 1024) {
        setError('Upload a PDF of 15 MB or less.')
        return
      }
      const path = `certificates/${crypto.randomUUID()}.pdf`
      const { error: uploadError } = await supabase.storage.from('library').upload(path, file, { contentType: file.type })
      if (uploadError) {
        setError(uploadError.message)
        return
      }
      filePath = path
    }
    if (form.status === 'verified' && !filePath) {
      setError('A certificate can be marked verified only after a PDF is uploaded.')
      return
    }
    const payload = {
      title: form.title,
      authority: form.authority,
      registration_number: form.registration_number || null,
      issue_date: form.issue_date || null,
      expiry_date: form.expiry_date || null,
      status: form.status,
      file_path: filePath || null,
      note: form.note,
      sort_order: Number(form.sort_order) || 0,
    }
    const query = form.id ? supabase.from('certificates').update(payload).eq('id', form.id) : supabase.from('certificates').insert(payload)
    const { error: saveError } = await query
    if (saveError) {
      setError(saveError.message)
      return
    }
    setForm(blank())
    setFile(null)
    load()
  }

  const remove = async (id?: string) => {
    if (!supabase || !id || !confirm('Delete this certificate record?')) return
    await supabase.from('certificates').delete().eq('id', id)
    load()
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
      <div>
        <h1 className="font-display text-4xl">Certificates</h1>
        <ul className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
          {rows.map((row) => (
            <li key={row.id} className="flex items-start justify-between gap-4 py-4">
              <button type="button" className="text-left" onClick={() => setForm(row)}>
                <span className="block font-display text-xl">{row.title}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-mute">{row.status}</span>
              </button>
              <button type="button" className="text-sm" onClick={() => remove(row.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
      <form className="grid gap-4" onSubmit={save}>
        <h2 className="font-display text-2xl">{form.id ? 'Edit certificate' : 'New certificate'}</h2>
        <input className="field" placeholder="Title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
        <input className="field" placeholder="Issuing authority" value={form.authority} onChange={(event) => setForm({ ...form, authority: event.target.value })} required />
        <input className="field" placeholder="Registration number" value={form.registration_number} onChange={(event) => setForm({ ...form, registration_number: event.target.value })} />
        <label className="text-sm">
          Issue date
          <input className="field" type="date" value={form.issue_date} onChange={(event) => setForm({ ...form, issue_date: event.target.value })} />
        </label>
        <label className="text-sm">
          Expiry date
          <input className="field" type="date" value={form.expiry_date} onChange={(event) => setForm({ ...form, expiry_date: event.target.value })} />
        </label>
        <select className="field" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as Row['status'] })}>
          <option value="pending">Pending</option>
          <option value="upon_request">Available upon request</option>
          <option value="verified">Verified</option>
        </select>
        <input type="file" accept="application/pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        <textarea className="field" placeholder="Note shown publicly" value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} />
        {error && <p className="text-sm text-[#8C3A32]">{error}</p>}
        <Button type="submit">Save certificate</Button>
      </form>
    </div>
  )
}
