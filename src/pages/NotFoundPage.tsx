import { Link } from 'react-router-dom'
import { Seo } from '@/components/seo/Seo'

export function NotFoundPage() {
  return (
    <section className="shell pb-28 pt-40">
      <Seo path="/404" title="Page not found" description="This page is not part of the Ganav Global Export website." noIndex />
      <p className="text-[11px] uppercase tracking-[0.2em] text-gold">404</p>
      <h1 className="display mt-4 text-5xl md:text-7xl">This page is not on the map.</h1>
      <Link to="/" className="mt-8 inline-block border-b border-forest pb-1">
        Return home
      </Link>
    </section>
  )
}
