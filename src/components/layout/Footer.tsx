import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { categories } from '@/data/products'
import { hasPublishedAddress, isEmail, telHref, addressLines } from '@/config/brand'
import { useContent } from '@/lib/content'
import { scrollPageTo } from '@/lib/scroll'

export function Footer() {
  const { brand } = useContent()
  const year = new Date().getFullYear()
  const email = isEmail(brand.email) ? brand.email : ''
  const phone = telHref(brand.phone)
  const address = hasPublishedAddress(brand) ? addressLines(brand) : []

  return (
    <footer className="bg-ink text-ivory">
      <div className="shell grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-display text-sm tracking-[0.18em]">{brand.name.toUpperCase()}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/75">{brand.shortDescription}</p>
          <p className="mt-8 text-sm text-gold">{brand.tagline}</p>
        </div>
        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold">Visit</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/80">
            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Products', '/products'],
              ['Certificates', '/certificates'],
              ['Documents', '/documents'],
              ['Contact', '/contact'],
              ['Inquire', '/inquire'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="hover:text-ivory">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold">Catalogue</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/80">
            {categories.map((category) => (
              <li key={category}>
                <Link to={`/products?category=${encodeURIComponent(category)}`} className="hover:text-ivory">
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/80">
            <li>{email ? <a href={`mailto:${email}`}>{email}</a> : 'Email available on request'}</li>
            <li>{phone ? <a href={phone}>{brand.phone}</a> : 'Phone available on request'}</li>
            <li>{address.length ? address.join(', ') : 'Address available on request'}</li>
            <li>{brand.hours}</li>
          </ul>
          <ul className="mt-6 flex gap-5 text-sm">
            {brand.social.linkedin && (
              <li>
                <a href={brand.social.linkedin} className="hover:text-gold" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
            )}
            {brand.social.instagram && (
              <li>
                <a href={brand.social.instagram} className="hover:text-gold" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="shell flex flex-col gap-4 py-6 text-xs tracking-wide text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brand.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-ivory">
              Privacy Policy
            </Link>
            <button type="button" className="inline-flex items-center gap-2 hover:text-ivory" onClick={() => scrollPageTo(0)}>
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
