import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useProducts } from '@/lib/catalog'
import { useContent } from '@/lib/content'
import { Reveal, SectionLabel, SectionTitle } from '@/components/ui/Reveal'
import { SafeImage } from '@/components/ui/SafeImage'

export function FeaturedProducts() {
  const products = useProducts().filter((product) => product.featured)
  const { home } = useContent()
  const [first, second] = home.featuredHeading.split('\n')
  const emphasis = products.filter((product) => product.emphasis)
  const rest = products.filter((product) => !product.emphasis)

  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <SectionLabel>02 — The catalogue</SectionLabel>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle>
              {first}
              {second && (
                <>
                  <br />
                  {second}
                </>
              )}
            </SectionTitle>
            <p className="max-w-sm text-sm leading-relaxed text-forest/75">{home.featuredSupport}</p>
          </div>
        </Reveal>
        <div className="mt-16 space-y-20">
          {emphasis.map((product, index) => (
            <article key={product.slug} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <Link to={`/products/${product.slug}`} className={`group relative block overflow-hidden bg-[#e7e1d4] lg:col-span-7 ${index % 2 ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/5] sm:aspect-[5/4]">
                  <SafeImage src={product.image} alt={product.imageAlt} className="zoom-img h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                </div>
              </Link>
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-mute">{product.category}</p>
                <h3 className="mt-3 font-display text-4xl tracking-tight">{product.name}</h3>
                <p className="mt-5 max-w-md text-base leading-relaxed text-forest/75">{product.summary}</p>
                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  <Link to={`/products/${product.slug}`} className="inline-flex items-center gap-2 border-b border-forest/30 pb-1 hover:border-forest">
                    View details <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link to={`/inquire?product=${product.slug}`} className="inline-flex items-center gap-2 border-b border-gold pb-1">
                    Inquire now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((product) => (
            <article key={product.slug} className="group">
              <Link to={`/products/${product.slug}`} className="block overflow-hidden bg-[#e7e1d4]">
                <div className="aspect-[4/5]">
                  <SafeImage src={product.image} alt={product.imageAlt} className="zoom-img h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                </div>
              </Link>
              <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-mute">{product.category}</p>
              <h3 className="mt-2 font-display text-2xl">{product.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-forest/75">{product.summary}</p>
              <div className="mt-5 flex gap-6 text-sm">
                <Link to={`/products/${product.slug}`} className="border-b border-forest/30 pb-0.5 hover:border-forest">
                  View details
                </Link>
                <Link to={`/inquire?product=${product.slug}`} className="border-b border-gold pb-0.5">
                  Inquire now
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
