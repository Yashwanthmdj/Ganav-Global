import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Check, Copy, Download, ExternalLink, Eye, FileClock, ShieldCheck, X } from 'lucide-react'
import { useCertificates } from '@/lib/catalog'
import { isCoveredByVerified, verifiedCertificates, type VerifiedCertificate } from '@/data/library'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Reveal, SectionLabel } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { lockScroll, unlockScroll } from '@/lib/scroll'

function CopyNumber({ value }: { value: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      className="group inline-flex items-center gap-2 font-mono text-[13px] tracking-wide text-forest"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setCopied(true)
          window.setTimeout(() => setCopied(false), 1600)
        })
      }}
      aria-label={`Copy number ${value}`}
    >
      {value}
      {copied ? <Check className="h-3.5 w-3.5 text-olive" /> : <Copy className="h-3.5 w-3.5 opacity-40 transition-opacity group-hover:opacity-100" />}
    </button>
  )
}

function CertificateCard({ certificate, index, onOpen }: { certificate: VerifiedCertificate; index: number; onOpen: () => void }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="group flex h-full flex-col border border-forest/10 bg-white transition-shadow duration-500 hover:shadow-lift">
        <button
          type="button"
          onClick={onOpen}
          className="relative block overflow-hidden bg-[#efebe0] px-8 pt-8"
          aria-label={`View ${certificate.title}`}
        >
          <div className="relative mx-auto aspect-[1/1.18] w-full max-w-[300px] overflow-hidden bg-white shadow-[0_18px_40px_rgba(11,31,23,0.18)] transition-transform duration-700 group-hover:-translate-y-2">
            <img src={certificate.image} alt={`${certificate.title} issued to Ganav Global Export`} loading="lazy" className="h-full w-full object-cover object-top" />
          </div>
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-forest px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">
            <BadgeCheck className="h-3.5 w-3.5 text-gold" /> Verified
          </span>
          <span className="absolute inset-0 grid place-items-center bg-ink/0 opacity-0 transition-all duration-500 group-hover:bg-ink/25 group-hover:opacity-100">
            <span className="inline-flex items-center gap-2 bg-ivory px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-forest">
              <Eye className="h-4 w-4" /> View certificate
            </span>
          </span>
        </button>
        <div className="flex flex-1 flex-col p-7">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold">{certificate.short}</p>
          <h2 className="mt-2 font-display text-xl leading-snug">{certificate.title}</h2>
          <p className="mt-1.5 text-sm text-mute">{certificate.authority}</p>
          <dl className="mt-6 space-y-3 border-t border-forest/10 pt-5 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Number</dt>
              <dd>
                <CopyNumber value={certificate.number} />
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Issued</dt>
              <dd>{certificate.issued}</dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Validity</dt>
              <dd className="text-right">{certificate.validity}</dd>
            </div>
          </dl>
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm">
            <button type="button" onClick={onOpen} className="inline-flex items-center gap-1.5 border-b border-forest/30 pb-0.5 hover:border-forest">
              <Eye className="h-4 w-4" /> View
            </button>
            <a href={certificate.file} download className="inline-flex items-center gap-1.5 border-b border-gold pb-0.5">
              <Download className="h-4 w-4" /> PDF
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function Lightbox({ certificate, onClose }: { certificate: VerifiedCertificate; onClose: () => void }) {
  useEffect(() => {
    lockScroll()
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-y-auto bg-ink/85 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      data-lenis-prevent
    >
      <div className="flex min-h-full items-center justify-center p-4 md:p-10">
        <motion.div
          className="grid w-full max-w-6xl overflow-hidden bg-ivory md:grid-cols-[1.25fr_1fr]"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="bg-[#e9e4d6] p-4 md:p-8">
            <img src={certificate.image} alt={certificate.title} className="mx-auto w-full max-w-[560px] bg-white shadow-lift" />
          </div>
          <div className="relative flex flex-col p-8 md:p-10">
            <button type="button" onClick={onClose} className="absolute right-4 top-4 grid h-10 w-10 place-items-center hover:bg-forest/5" aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-gold">
              <ShieldCheck className="h-4 w-4" /> Verified document
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight">{certificate.title}</h2>
            <p className="mt-2 text-sm text-mute">{certificate.authority}</p>
            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Certificate number</dt>
                <dd className="mt-1">
                  <CopyNumber value={certificate.number} />
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Issued</dt>
                  <dd className="mt-1">{certificate.issued}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Validity</dt>
                  <dd className="mt-1">{certificate.validity}</dd>
                </div>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Scope</dt>
                <dd className="mt-1 leading-relaxed text-forest/80">{certificate.scope}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Issued to</dt>
                <dd className="mt-1 leading-relaxed text-forest/80">Ganav Global Export, Nagpur, Maharashtra, India</dd>
              </div>
            </dl>
            <div className="mt-auto flex flex-wrap gap-3 pt-10">
              <a href={certificate.file} download className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-ivory hover:bg-ink">
                <Download className="h-4 w-4" /> Download PDF
              </a>
              {certificate.verifyUrl && (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-forest/25 px-5 py-3 text-[12px] uppercase tracking-[0.14em] hover:border-forest"
                >
                  {certificate.verifyLabel} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function CertificatesPage() {
  const [active, setActive] = useState<VerifiedCertificate | null>(null)
  const onRequest = useCertificates().filter((certificate) => !isCoveredByVerified(certificate))

  return (
    <>
      <Seo path="/certificates" />
      <section className="relative overflow-hidden bg-ivory pb-16 pt-32">
        <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full border border-gold/20" />
        <div className="pointer-events-none absolute -right-20 top-32 h-[360px] w-[360px] rounded-full border border-gold/15" />
        <div className="shell relative">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Certificates' }]} />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionLabel>Compliance & quality</SectionLabel>
              <h1 className="display max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)]">
                Certified, registered <span className="text-olive">& ready to export.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-forest/75">
                Every certificate below is published from the original document issued to Ganav Global Export. Open any of them to read the full certificate, download the PDF, or check it yourself on the issuing authority&rsquo;s portal.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px border border-forest/10 bg-forest/10 lg:col-span-4">
              {[
                ['04', 'Verified certificates'],
                ['ISO', '9001:2015 QMS'],
                ['FSSAI', 'Central licence'],
                ['MSME', 'Udyam registered'],
              ].map(([value, label]) => (
                <div key={label} className="bg-ivory p-5">
                  <p className="font-display text-2xl text-forest">{value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-mute">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f0e6] py-20">
        <div className="shell">
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {verifiedCertificates.map((certificate, index) => (
              <CertificateCard key={certificate.id} certificate={certificate} index={index} onOpen={() => setActive(certificate)} />
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-mute">
            Personal identity details of the proprietor have been removed from the public copy of the FSSAI licence. The complete document is shared with buyers on request.
          </p>
        </div>
      </section>

      {onRequest.length > 0 && (
        <section className="bg-ivory py-20">
          <div className="shell">
            <Reveal>
              <SectionLabel>Shipment documents</SectionLabel>
              <h2 className="display max-w-3xl text-[clamp(2rem,4vw,3.4rem)]">Available on request.</h2>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-forest/75">
                These documents depend on the product, the batch or the destination. They are prepared for your order and shared once the requirement is confirmed.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-px border border-forest/10 bg-forest/10 sm:grid-cols-2 lg:grid-cols-3">
              {onRequest.map((certificate) => (
                <div key={certificate.id} className="flex flex-col bg-ivory p-7">
                  <FileClock className="h-5 w-5 text-gold" />
                  <h3 className="mt-4 font-display text-lg">{certificate.title}</h3>
                  <p className="mt-1 text-xs text-mute">{certificate.authority}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-forest/70">{certificate.note}</p>
                  <Link to={`/inquire?document=${encodeURIComponent(certificate.title)}`} className="mt-5 w-fit border-b border-gold pb-0.5 text-sm">
                    Request document
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-ink py-20 text-ivory">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl">Need documents for your buyer or customs?</h2>
            <p className="mt-3 max-w-xl text-sm text-ivory/70">Tell us the product and destination and we will send the complete compliance set with your quotation.</p>
          </div>
          <Button to="/inquire" variant="gold">
            Request a quotation
          </Button>
        </div>
      </section>

      <AnimatePresence>{active && <Lightbox certificate={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </>
  )
}
