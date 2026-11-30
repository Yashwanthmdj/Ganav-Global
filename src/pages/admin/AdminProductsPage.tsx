import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { categories, type Category, type Spec } from '@/data/products'
import { supabase } from '@/lib/supabase'
import { slugify } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface ProductRow {
  id?: string
  slug: string
  name: string
  category: Category
  summary: string
  overview: string
  botanical_name: string
  origin: string
  grades: string
  specifications: Spec[]
  testing: string
  packaging: string
  storage: string
  shelf_life: string
  moq: string
  applications: string
  coa: string
  image_path: string
  image_alt: string
  featured: boolean
  emphasis: boolean
  published: boolean
  sort_order: number
  seo_title: string
  seo_description: string
}

const empty = (): ProductRow => ({
  slug: '',
  name: '',
  category: 'Ground Spices',
  summary: '',
  overview: '',
  botanical_name: '',
  origin: 'India',
  grades: 'Available upon request',
  specifications: [{ label: 'Mesh', value: 'Available upon request' }],
  testing: 'Moisture\nMicrobiology',
  packaging: 'Multi-wall paper bags',
  storage: 'Available upon request',
  shelf_life: 'Available upon request',
  moq: 'Available upon request',
  applications: '',
  coa: 'Available for the batch on request.',
  image_path: '',
  image_alt: '',
  featured: true,
  emphasis: false,
  published: true,
  sort_order: 1,
  seo_title: '',
  seo_description: '',
})

function lines(value: string) {
  return value
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)
}

export function AdminProductsPage() {
  const [rows, setRows] = useState<Array<{ id: string; name: string; slug: string; published: boolean }>>([])
  const [error, setError] = useState('')

  const load = () => {
    supabase
      ?.from('products')
      .select('id, name, slug, published')
      .order('sort_order')
      .then(({ data, error: queryError }) => {
        if (queryError) setError(queryError.message)
        else setRows(data || [])
      })
  }

  useEffect(load, [])

  const remove = async (id: string) => {
    if (!supabase || !confirm('Delete this product?')) return
    await supabase.from('products').delete().eq('id', id)
    load()
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-4xl">Products</h1>
        <Link to="/admin/products/new" className="bg-forest px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-ivory">
          Add product
        </Link>
      </div>
      {error && <p className="mt-4 text-sm text-[#8C3A32]">{error}</p>}
      <ul className="mt-8 divide-y divide-forest/10 border-y border-forest/10">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-4 py-4">
            <div>
              <p className="font-display text-xl">{row.name}</p>
              <p className="text-xs text-mute">{row.published ? 'Published' : 'Hidden'}</p>
            </div>
            <div className="flex gap-4 text-sm">
              <Link to={`/admin/products/${row.id}`}>Edit</Link>
              <button type="button" onClick={() => remove(row.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
        {rows.length === 0 && <li className="py-8 text-sm text-mute">No products in the database yet. The public site is still using the built-in catalogue.</li>}
      </ul>
    </div>
  )
}

export function AdminProductEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState<ProductRow>(empty())
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!supabase || !id || id === 'new') return
    supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) return
        setForm({
          ...empty(),
          ...data,
          botanical_name: data.botanical_name || '',
          specifications: Array.isArray(data.specifications) ? data.specifications : [],
          testing: Array.isArray(data.testing) ? data.testing.join('\n') : '',
          packaging: Array.isArray(data.packaging) ? data.packaging.join('\n') : '',
          applications: Array.isArray(data.applications) ? data.applications.join('\n') : '',
          seo_title: data.seo_title || '',
          seo_description: data.seo_description || '',
        })
      })
  }, [id])

  const update = (key: keyof ProductRow, value: ProductRow[keyof ProductRow]) => setForm((current) => ({ ...current, [key]: value }))

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setSaving(true)
    setError('')
    let imagePath = form.image_path
    if (file) {
      if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
        setSaving(false)
        setError('Use a JPG, PNG or WebP image under 5 MB.')
        return
      }
      const path = `products/${slugify(form.slug || form.name)}-${crypto.randomUUID()}.${file.name.split('.').pop()}`
      const { error: uploadError } = await supabase.storage.from('media').upload(path, file, { contentType: file.type })
      if (uploadError) {
        setSaving(false)
        setError(uploadError.message)
        return
      }
      imagePath = supabase.storage.from('media').getPublicUrl(path).data.publicUrl
    }
    const payload = {
      slug: slugify(form.slug || form.name),
      name: form.name,
      category: form.category,
      summary: form.summary,
      overview: form.overview,
      botanical_name: form.botanical_name || null,
      origin: form.origin,
      grades: form.grades,
      specifications: form.specifications,
      testing: lines(form.testing),
      packaging: lines(form.packaging),
      storage: form.storage,
      shelf_life: form.shelf_life,
      moq: form.moq,
      applications: lines(form.applications),
      coa: form.coa,
      image_path: imagePath,
      image_alt: form.image_alt || form.name,
      featured: form.featured,
      emphasis: form.emphasis,
      published: form.published,
      sort_order: Number(form.sort_order) || 0,
      seo_title: form.seo_title || null,
      seo_description: form.seo_description || null,
    }
    const query = id && id !== 'new' ? supabase.from('products').update(payload).eq('id', id) : supabase.from('products').insert(payload)
    const { error: saveError } = await query
    setSaving(false)
    if (saveError) {
      setError(saveError.message)
      return
    }
    navigate('/admin/products')
  }

  return (
    <form className="max-w-3xl" onSubmit={save}>
      <h1 className="font-display text-4xl">{id === 'new' ? 'New product' : 'Edit product'}</h1>
      <div className="mt-8 grid gap-5">
        <label>
          <span className="label">Name</span>
          <input className="field" value={form.name} onChange={(event) => update('name', event.target.value)} required />
        </label>
        <label>
          <span className="label">Slug</span>
          <input className="field" value={form.slug} onChange={(event) => update('slug', event.target.value)} placeholder="Generated from the name if empty" />
        </label>
        <label>
          <span className="label">Category</span>
          <select className="field" value={form.category} onChange={(event) => update('category', event.target.value as Category)}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          <span className="label">Summary</span>
          <textarea className="field" value={form.summary} onChange={(event) => update('summary', event.target.value)} required />
        </label>
        <label>
          <span className="label">Overview</span>
          <textarea className="field" value={form.overview} onChange={(event) => update('overview', event.target.value)} required />
        </label>
        <label>
          <span className="label">Botanical name</span>
          <input className="field" value={form.botanical_name} onChange={(event) => update('botanical_name', event.target.value)} />
        </label>
        <label>
          <span className="label">Image</span>
          <input type="file" accept="image/*" className="mt-2 block text-sm" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        </label>
        <label>
          <span className="label">Image description</span>
          <input className="field" value={form.image_alt} onChange={(event) => update('image_alt', event.target.value)} />
        </label>
        <div>
          <p className="label">Specifications</p>
          {form.specifications.map((spec, index) => (
            <div key={`${spec.label}-${index}`} className="mb-3 grid grid-cols-2 gap-3">
              <input
                className="field"
                value={spec.label}
                onChange={(event) => {
                  const next = [...form.specifications]
                  next[index] = { ...spec, label: event.target.value }
                  update('specifications', next)
                }}
              />
              <input
                className="field"
                value={spec.value}
                onChange={(event) => {
                  const next = [...form.specifications]
                  next[index] = { ...spec, value: event.target.value }
                  update('specifications', next)
                }}
              />
            </div>
          ))}
          <button type="button" className="text-sm" onClick={() => update('specifications', [...form.specifications, { label: '', value: 'Available upon request' }])}>
            Add specification
          </button>
        </div>
        {([
          ['grades', 'Grades'],
          ['storage', 'Storage'],
          ['shelf_life', 'Shelf life'],
          ['moq', 'Minimum order'],
          ['coa', 'COA note'],
        ] as const).map(([key, label]) => (
          <label key={key}>
            <span className="label">{label}</span>
            <input className="field" value={form[key]} onChange={(event) => update(key, event.target.value)} />
          </label>
        ))}
        <label>
          <span className="label">Testing, one per line</span>
          <textarea className="field" value={form.testing} onChange={(event) => update('testing', event.target.value)} />
        </label>
        <label>
          <span className="label">Packaging, one per line</span>
          <textarea className="field" value={form.packaging} onChange={(event) => update('packaging', event.target.value)} />
        </label>
        <label>
          <span className="label">Applications, one per line</span>
          <textarea className="field" value={form.applications} onChange={(event) => update('applications', event.target.value)} />
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={form.published} onChange={(event) => update('published', event.target.checked)} /> Published
        </label>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" checked={form.featured} onChange={(event) => update('featured', event.target.checked)} /> Featured on the home page
        </label>
        <label>
          <span className="label">Sort order</span>
          <input className="field" type="number" value={form.sort_order} onChange={(event) => update('sort_order', Number(event.target.value))} />
        </label>
        <label>
          <span className="label">SEO title</span>
          <input className="field" value={form.seo_title} onChange={(event) => update('seo_title', event.target.value)} />
        </label>
        <label>
          <span className="label">SEO description</span>
          <textarea className="field" value={form.seo_description} onChange={(event) => update('seo_description', event.target.value)} />
        </label>
        {error && <p className="text-sm text-[#8C3A32]">{error}</p>}
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save product'}
        </Button>
      </div>
    </form>
  )
}
