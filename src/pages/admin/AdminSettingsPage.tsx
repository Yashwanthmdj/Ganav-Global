import { FormEvent, useEffect, useState } from 'react'
import { homeCopy, seoDefaults } from '@/data/content'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'

const pages = Object.keys(seoDefaults)

export function AdminSettingsPage() {
  const [company, setCompany] = useState({
    company_name: '',
    legal_name: '',
    email: '',
    phone: '',
    whatsapp: '',
    hours: '',
    address_line1: '',
    address_line2: '',
    city: '',
    region: '',
    postal_code: '',
    country: 'India',
    map_embed_url: '',
    linkedin: '',
    instagram: '',
  })
  const [homepage, setHomepage] = useState({ ...homeCopy })
  const [seo, setSeo] = useState(seoDefaults)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) return
        setCompany((current) => ({
          ...current,
          ...Object.fromEntries(Object.keys(current).map((key) => [key, data[key] || ''])),
        }))
        if (data.homepage && typeof data.homepage === 'object') {
          setHomepage((current) => ({ ...current, ...data.homepage }))
        }
      })
    supabase
      .from('seo_pages')
      .select('path, title, description')
      .then(({ data }) => {
        if (!data) return
        setSeo((current) => {
          const next = { ...current }
          data.forEach((page) => {
            next[page.path] = { title: page.title, description: page.description }
          })
          return next
        })
      })
  }, [])

  const save = async (event: FormEvent) => {
    event.preventDefault()
    if (!supabase) return
    setError('')
    setNotice('')
    if (company.map_embed_url && !company.map_embed_url.startsWith('https://www.google.com/maps/embed?')) {
      setError('The map must be a Google Maps embed URL, or left blank.')
      return
    }
    const settings = await supabase.from('site_settings').upsert({ id: 1, ...company, homepage })
    if (settings.error) {
      setError(settings.error.message)
      return
    }
    const seoRows = pages.map((path) => ({ path, title: seo[path].title, description: seo[path].description }))
    const seoResult = await supabase.from('seo_pages').upsert(seoRows)
    if (seoResult.error) {
      setError(seoResult.error.message)
      return
    }
    setNotice('Saved. Reload the public site to see company and homepage changes.')
  }

  return (
    <form className="max-w-3xl" onSubmit={save}>
      <h1 className="font-display text-4xl">Settings</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {(
          [
            ['company_name', 'Company name'],
            ['legal_name', 'Legal name'],
            ['email', 'Email'],
            ['phone', 'Phone'],
            ['whatsapp', 'WhatsApp'],
            ['hours', 'Hours'],
            ['address_line1', 'Address line 1'],
            ['address_line2', 'Address line 2'],
            ['city', 'City'],
            ['region', 'Region'],
            ['postal_code', 'Postal code'],
            ['country', 'Country'],
            ['linkedin', 'LinkedIn URL'],
            ['instagram', 'Instagram URL'],
          ] as const
        ).map(([key, label]) => (
          <label key={key}>
            <span className="label">{label}</span>
            <input className="field" value={company[key]} onChange={(event) => setCompany({ ...company, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="label">Google Maps embed URL</span>
        <input className="field" value={company.map_embed_url} onChange={(event) => setCompany({ ...company, map_embed_url: event.target.value })} />
      </label>
      <h2 className="mt-12 font-display text-2xl">Homepage</h2>
      <div className="mt-4 grid gap-4">
        {(Object.keys(homeCopy) as Array<keyof typeof homeCopy>).map((key) => (
          <label key={key}>
            <span className="label">{key}</span>
            <textarea className="field" value={homepage[key]} onChange={(event) => setHomepage({ ...homepage, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <h2 className="mt-12 font-display text-2xl">SEO</h2>
      <div className="mt-4 grid gap-6">
        {pages.map((path) => (
          <fieldset key={path} className="grid gap-3">
            <legend className="text-sm">{path}</legend>
            <input className="field" value={seo[path].title} onChange={(event) => setSeo({ ...seo, [path]: { ...seo[path], title: event.target.value } })} />
            <textarea className="field" value={seo[path].description} onChange={(event) => setSeo({ ...seo, [path]: { ...seo[path], description: event.target.value } })} />
          </fieldset>
        ))}
      </div>
      {error && <p className="mt-4 text-sm text-[#8C3A32]">{error}</p>}
      {notice && <p className="mt-4 text-sm">{notice}</p>}
      <Button type="submit" className="mt-6">
        Save settings
      </Button>
    </form>
  )
}
