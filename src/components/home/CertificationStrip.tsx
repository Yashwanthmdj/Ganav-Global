import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck } from 'lucide-react'
import { verifiedCertificates } from '@/data/library'
import { Reveal, SectionLabel } from '@/components/ui/Reveal'

export function CertificationStrip() {
  return (
    <section className="overflow-hidden bg-ink py-24 text-ivory md:py-28">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <SectionLabel light>Certified & registered</SectionLabel>
          <h2 className="display text-[clamp(2.2rem,4.4vw,3.8rem)]">
            Quality you can <span className="text-gold">verify.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/70">
            ISO 9001:2015 certified quality management, an FSSAI Central Licence, GST and Udyam MSME registration — each one published from the original document.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm">
            {verifiedCertificates.map((certificate) => (
              <li key={certificate.id} className="flex items-center gap-2 text-ivory/85">
                <BadgeCheck className="h-4 w-4 shrink-0 text-gold" />
                {certificate.short}
              </li>
            ))}
          </ul>
          <Link to="/certificates" className="mt-10 inline-flex items-center gap-2 border-b border-gold pb-1 text-[12px] uppercase tracking-[0.16em] hover:gap-3 transition-all">
            View all certificates <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {verifiedCertificates.map((certificate, index) => (
              <Reveal key={certificate.id} delay={index * 0.1}>
                <Link
                  to="/certificates"
                  className={`group block bg-white p-1.5 shadow-[0_24px_50px_rgba(0,0,0,0.35)] transition-transform duration-700 hover:-translate-y-3 ${index % 2 ? 'sm:mt-10' : ''}`}
                >
                  <img src={certificate.image} alt={certificate.title} loading="lazy" className="aspect-[1/1.41] w-full object-cover object-top" />
                  <span className="block px-1 pb-1 pt-2 text-center text-[10px] uppercase tracking-[0.14em] text-forest">{certificate.short}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
