import { FormEvent, useEffect, useState } from 'react'
import { documentCategories, type DocumentCategory, type DocumentVisibility } from '@/data/library'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'

interface Row {
  id?: string
  title: string
  category: DocumentCategory
  summary: string
  visibility: DocumentVisibility
  file_path: string
  sort_order: number
}

const blank = (): Row => ({
  title: '',
  category: 'Company Profile',
  summary: '',
  visibility: 'upon_request',
  file_path: '',
  sort_order: 1,
})

export function AdminDocumentsPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [form, setForm] = useState<Row>(blank())
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  const load = () => {
    supabase
      ?.from('documents')
      .select('*')
      .order('sort_order')
      .then(({ data, error: queryError }) => {
        if (queryError) setError(queryError.message)
        else {
          setRows(
            (data || []).map((row) => ({
              id: row.id,
              title: row.title,
              category: row.category,
              summary: row.summary || '',
              visibility: row.visibility,
              file_path: row.file_path || '',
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
    let filePath = form.file_path
    if (file) {
      if (file.type !== 'application/pdf' || file.size > 15 * 1024 * 1024) {
        setError('Upload a PDF of 15 MB or less.')
        return
      }
      const path = `documents/${crypto.randomUUID()}.pdf`
      const { error: uploadError } = await supabase.storage.from('library').upload(path, file, { contentType: 'application/pdf' })
      if (uploadError) {
        setError(uploadError.message)
        return
      }
      filePath = path
    }
    if (form.visibility !== 'upon_request' && !filePath) {
      setError('Public and private documents need a file.')
      return
    }
    const payload = {
      title: form.title,
      category: form.category,
      summary: form.summary,
      visibility: form.visibility,
      file_path: filePath || null,
      sort_order: Number(form.sort_order) || 0,
    }
    const query = form.id ? supabase.from('documents').update(payload).eq('id', form.id) : supabase.from('documents').insert(payload)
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
    if (!supabase || !id || !confirm('Delete this document record?')) return
    await supabase.from('documents').delete().eq('id', id)
    load()
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl">Documents</h1>
        <ul className="mt-6 divide-y divide-forest/10 border-y border-forest/10">
          {rows.map((row) => (
            <li key={row.id} className="flex items-start justify-between gap-4 py-4">
              <button type="button" className="text-left" onClick={() => setForm(row)}>
                <span className="block font-display text-xl">{row.title}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-mute">{row.visibility}</span>
              </button>
              <button type="button" className="text-sm" onClick={() => remove(row.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
      <form className="grid gap-4" onSubmit={save}>
        <h2 className="font-display text-2xl">{form.id ? 'Edit document' : 'New document'}</h2>
        <input className="field" placeholder="Title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
        <select className="field" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as DocumentCategory })}>
          {documentCategories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <textarea className="field" placeholder="Summary" value={form.summary} onChange={(event) => setForm({ ...form, summary: event.target.value })} />
        <select className="field" value={form.visibility} onChange={(event) => setForm({ ...form, visibility: event.target.value as DocumentVisibility })}>
          <option value="public">Public</option>
          <option value="private">Private</option>
          <option value="upon_request">Available upon request</option>
        </select>
        <input type="file" accept="application/pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        {error && <p className="text-sm text-[#8C3A32]">{error}</p>}
        <Button type="submit">Save document</Button>
      </form>
    </div>
  )
}
