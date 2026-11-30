import { useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { siteUrl } from '@/config/brand'
import { useContent } from '@/lib/content'

interface SeoProps {
  path: string
  title?: string
  description?: string
  image?: string
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  noIndex?: boolean
}

export function Seo({ path, title, description, image = '/images/hero/fields.webp', jsonLd, noIndex = false }: SeoProps) {
  const content = useContent()
  const defaults = content.seo[path]
  const resolvedTitle = title || defaults?.title || content.brand.name
  const fullTitle = resolvedTitle.includes(content.brand.name) ? resolvedTitle : `${resolvedTitle} · ${content.brand.name}`
  const resolvedDescription = description || defaults?.description || content.brand.shortDescription
  const origin = siteUrl()
  const canonical = origin ? `${origin}${path}` : undefined
  const imageUrl = image.startsWith('http') ? image : origin ? `${origin}${image}` : undefined

  useEffect(() => {
    document.title = fullTitle
    const meta = document.querySelector('meta[name="description"]')
    if (meta) meta.setAttribute('content', resolvedDescription)
    else {
      const created = document.createElement('meta')
      created.name = 'description'
      created.content = resolvedDescription
      document.head.appendChild(created)
    }
    if (noIndex) {
      let robots = document.querySelector('meta[name="robots"]')
      if (!robots) {
        robots = document.createElement('meta')
        robots.setAttribute('name', 'robots')
        document.head.appendChild(robots)
      }
      robots.setAttribute('content', 'noindex, nofollow')
    }
  }, [fullTitle, resolvedDescription, noIndex])

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={resolvedDescription} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:type" content="website" />
      {canonical && <meta property="og:url" content={canonical} />}
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  )
}
