import { Link, useParams } from 'react-router-dom'
import { useProducts } from '@/lib/catalog'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { SafeImage } from '@/components/ui/SafeImage'
import { siteUrl } from '@/config/brand'
import { useContent } from '@/lib/content'

export function ProductDetailPage() {
  const { slug = '' } = useParams()
  const products = useProducts()
  const product = products.find((item) => item.slug === slug)
  const { brand } = useContent()

  if (!product) {
    return (
      <section className="shell pb-24 pt-36">
        <Seo path={`/products/${slug}`} title="Product not found" description="This product is not in the catalogue." noIndex />
        <h1 className="display text-5xl">This product is not in the catalogue.</h1>
        <Link to="/products" className="mt-8 inline-block border-b border-forest pb-1">
          Return to products
        </Link>
      </section>
    )
  }

  const origin = siteUrl()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.summary,
    category: product.category,
    image: origin ? `${origin}${product.image}` : undefined,
    brand: { '@type': 'Brand', name: brand.name },
    countryOfOrigin: product.origin,
  }

  return (
    <article className="bg-ivory pb-24 pt-32">
      <Seo path={`/products/${product.slug}`} title={product.name} description={product.summary} image={product.image} jsonLd={jsonLd} />
      <div className="shell">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: product.name }]} />
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="overflow-hidden bg-[#e7e1d4] lg:col-span-7">
            <SafeImage src={product.image} alt={product.imageAlt} priority className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
          </div>
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mute">{product.category}</p>
            <h1 className="display mt-3 text-[clamp(2.8rem,5vw,4.6rem)]">{product.name}</h1>
            {product.botanicalName && <p className="mt-3 text-sm italic text-mute">{product.botanicalName}</p>}
            <p className="mt-6 text-base leading-relaxed text-forest/80">{product.overview}</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-forest/10 py-6 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Origin</dt>
                <dd className="mt-2">{product.origin}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Grades</dt>
                <dd className="mt-2">{product.grades}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Minimum order</dt>
                <dd className="mt-2">{product.moq}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Shelf life</dt>
                <dd className="mt-2">{product.shelfLife}</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={`/inquire?product=${product.slug}&sample=1`} variant="gold">
                Request Sample
              </Button>
              <Button to={`/inquire?product=${product.slug}`} variant="forest">
                Request Quotation
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl">Technical specifications</h2>
            <p className="mt-3 text-sm text-forest/70">Parameters are agreed per order. No standard value is published here.</p>
            <table className="mt-6 w-full text-left text-sm">
              <caption className="sr-only">Specification parameters marked available upon request</caption>
              <tbody>
                {product.specifications.map((spec) => (
                  <tr key={spec.label} className="border-b border-forest/10">
                    <th scope="row" className="py-3 pr-4 font-medium">
                      {spec.label}
                    </th>
                    <td className="py-3 text-forest/70">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <section className="space-y-10">
            <div>
              <h2 className="font-display text-3xl">Testing</h2>
              <p className="mt-3 text-sm leading-relaxed text-forest/75">
                The parameters below can be included in an independent laboratory test. The panel is agreed before the order. Results are reported on the batch Certificate of Analysis.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {product.testing.map((item) => (
                  <li key={item} className="border-b border-forest/10 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl">Packaging</h2>
              <ul className="mt-4 space-y-2 text-sm text-forest/80">
                {product.packaging.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl">Storage</h2>
              <p className="mt-3 text-sm text-forest/75">{product.storage}</p>
            </div>
            <div>
              <h2 className="font-display text-3xl">Industrial applications</h2>
              <ul className="mt-4 space-y-2 text-sm text-forest/80">
                {product.applications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl">Certificate of Analysis</h2>
              <p className="mt-3 text-sm leading-relaxed text-forest/75">{product.coa}</p>
            </div>
          </section>
        </div>
      </div>
    </article>
  )
}
