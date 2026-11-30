import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { categories } from '@/data/products'
import { useProducts } from '@/lib/catalog'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SafeImage } from '@/components/ui/SafeImage'
import { useReducedMotion } from '@/hooks/useMedia'

export function ProductsPage() {
  const products = useProducts()
  const [params, setParams] = useSearchParams()
  const reduced = useReducedMotion()
  const initial = params.get('category') || 'All'
  const [category, setCategory] = useState(categories.includes(initial as (typeof categories)[number]) ? initial : 'All')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const next = params.get('category') || 'All'
    setCategory(categories.includes(next as (typeof categories)[number]) ? next : 'All')
  }, [params])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return products.filter((product) => {
      const categoryMatch = category === 'All' || product.category === category
      const text = `${product.name} ${product.botanicalName || ''} ${product.category} ${product.summary}`.toLowerCase()
      return categoryMatch && (!needle || text.includes(needle))
    })
  }, [products, category, query])

  const choose = (next: string) => {
    setCategory(next)
    const updated = new URLSearchParams(params)
    if (next === 'All') updated.delete('category')
    else updated.set('category', next)
    setParams(updated, { replace: true })
  }

  return (
    <section className="bg-ivory pb-24 pt-32">
      <Seo path="/products" />
      <div className="shell">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} />
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h1 className="display max-w-3xl text-[clamp(3rem,6vw,5.4rem)]">Bulk ingredients, described plainly.</h1>
          <p className="max-w-sm text-sm leading-relaxed text-forest/75">
            Search the catalogue or filter by form. Values that have not been agreed for a buyer are marked available upon request.
          </p>
        </div>
        <div className="mt-12 flex flex-col gap-6 border-y border-forest/10 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Product categories">
            {['All', ...categories].map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={`shrink-0 px-3 py-2 text-[11px] uppercase tracking-[0.16em] ${category === item ? 'bg-forest text-ivory' : 'text-mute hover:text-forest'}`}
                onClick={() => choose(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="block min-w-[16rem]">
            <span className="sr-only">Search products</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name or botanical name" className="field" />
          </label>
        </div>
        {filtered.length === 0 ? (
          <p className="py-20 text-forest/70">No product matches that search.</p>
        ) : (
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => {
                const card = (
                  <article className="group">
                    <Link to={`/products/${product.slug}`} className="block overflow-hidden bg-[#e7e1d4]">
                      <div className="aspect-[4/5]">
                        <SafeImage src={product.image} alt={product.imageAlt} className="zoom-img h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                      </div>
                    </Link>
                    <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-mute">{product.category}</p>
                    <h2 className="mt-2 font-display text-2xl">
                      <Link to={`/products/${product.slug}`}>{product.name}</Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-forest/75">{product.summary}</p>
                    <div className="mt-5 flex gap-6 text-sm">
                      <Link to={`/products/${product.slug}`} className="border-b border-forest/30 pb-0.5">
                        View details
                      </Link>
                      <Link to={`/inquire?product=${product.slug}`} className="border-b border-gold pb-0.5">
                        Inquire now
                      </Link>
                    </div>
                  </article>
                )
                if (reduced) return <div key={product.slug}>{card}</div>
                return (
                  <motion.div key={product.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                    {card}
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  )
}
