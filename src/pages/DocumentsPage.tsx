import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { documentCategories } from '@/data/library'
import { useDocuments } from '@/lib/catalog'
import { supabase } from '@/lib/supabase'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { formatStatus } from '@/lib/utils'

export function DocumentsPage() {
  const documents = useDocuments()
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return documents.filter((document) => {
      const categoryMatch = category === 'All' || document.category === category
      const text = `${document.title} ${document.summary} ${document.category}`.toLowerCase()
      return categoryMatch && (!needle || text.includes(needle))
    })
  }, [documents, category, query])

  const openFile = async (path: string) => {
    if (!supabase) {
      setNotice('File access needs Supabase to be connected.')
      return
    }
    const { data, error } = await supabase.storage.from('library').createSignedUrl(path, 60 * 20)
    if (error || !data?.signedUrl) {
      setNotice('This file could not be opened.')
      return
    }
    setNotice('')
    window.open(data.signedUrl, '_blank', 'noopener')
  }

  return (
    <section className="bg-ivory pb-24 pt-32">
      <Seo path="/documents" />
      <div className="shell">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Documents' }]} />
        <h1 className="display max-w-4xl text-[clamp(3rem,6vw,5.4rem)]">A library with a lock on it.</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-forest/75">
          Public documents can be previewed and downloaded. Files marked available upon request are not published. Private files are never listed here.
        </p>
        <div className="mt-12 flex flex-col gap-6 border-y border-forest/10 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto">
            {['All', ...documentCategories].map((item) => (
              <button
                key={item}
                type="button"
                className={`shrink-0 px-3 py-2 text-[11px] uppercase tracking-[0.14em] ${category === item ? 'bg-forest text-ivory' : 'text-mute'}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="min-w-[16rem]">
            <span className="sr-only">Search documents</span>
            <input className="field" value={query} placeholder="Search documents" onChange={(event) => setQuery(event.target.value)} />
          </label>
        </div>
        <div className="mt-8 divide-y divide-forest/10 border-b border-forest/10">
          {filtered.map((document) => {
            const downloadable = document.visibility === 'public' && Boolean(document.filePath)
            return (
              <article key={document.id} className="grid gap-4 py-7 md:grid-cols-12 md:items-start">
                <div className="md:col-span-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-mute">{document.category}</p>
                  <h2 className="mt-2 font-display text-2xl">{document.title}</h2>
                </div>
                <p className="text-sm leading-relaxed text-forest/75 md:col-span-6">{document.summary}</p>
                <div className="md:col-span-3 md:text-right">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold">{formatStatus(document.visibility)}</p>
                  {downloadable ? (
                    <div className="mt-4 flex gap-4 md:justify-end">
                      <button type="button" className="text-sm border-b border-forest/30 pb-0.5" onClick={() => openFile(document.filePath!)}>
                        Preview
                      </button>
                      <button type="button" className="text-sm border-b border-gold pb-0.5" onClick={() => openFile(document.filePath!)}>
                        Download
                      </button>
                    </div>
                  ) : (
                    <Link to={`/inquire?document=${encodeURIComponent(document.title)}`} className="mt-4 inline-block text-sm border-b border-gold pb-0.5">
                      Request document
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
          {filtered.length === 0 && <p className="py-16 text-forest/70">No document matches that search.</p>}
        </div>
        {notice && (
          <p className="mt-6 text-sm text-[#8C3A32]" role="status">
            {notice}
          </p>
        )}
      </div>
    </section>
  )
}
