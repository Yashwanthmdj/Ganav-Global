import { Link } from 'react-router-dom'
import { useCertificates } from '@/lib/catalog'
import { supabase } from '@/lib/supabase'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { formatStatus } from '@/lib/utils'

async function openFile(path: string) {
  if (!supabase) return
  const { data, error } = await supabase.storage.from('library').createSignedUrl(path, 60 * 20)
  if (!error && data?.signedUrl) window.open(data.signedUrl, '_blank', 'noopener')
}

export function CertificatesPage() {
  const certificates = useCertificates()

  return (
    <section className="bg-ivory pb-24 pt-32">
      <Seo path="/certificates" />
      <div className="shell">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Certificates' }]} />
        <h1 className="display max-w-4xl text-[clamp(3rem,6vw,5.4rem)]">Documents, not declarations.</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-forest/75">
          A certificate is marked verified only after the file has been uploaded and reviewed. Pending and available-upon-request entries are not claims of certification, and no registration number is shown until the document exists.
        </p>
        <div className="mt-14 divide-y divide-forest/10 border-y border-forest/10">
          {certificates.map((certificate) => {
            const verified = certificate.status === 'verified' && Boolean(certificate.filePath)
            return (
              <article key={certificate.id} className="grid gap-6 py-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h2 className="font-display text-2xl">{certificate.title}</h2>
                  <p className="mt-2 text-sm text-mute">{certificate.authority}</p>
                </div>
                <dl className="grid grid-cols-2 gap-4 text-sm md:col-span-4">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Number</dt>
                    <dd className="mt-1">{certificate.number || 'Not published'}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Status</dt>
                    <dd className="mt-1">{verified ? 'Verified' : formatStatus(certificate.status)}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Issued</dt>
                    <dd className="mt-1">{certificate.issued || '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-mute">Expires</dt>
                    <dd className="mt-1">{certificate.expires || '—'}</dd>
                  </div>
                </dl>
                <div className="md:col-span-3">
                  <p className="text-sm leading-relaxed text-forest/75">{certificate.note}</p>
                  {verified && certificate.filePath ? (
                    <div className="mt-4 flex gap-4 text-sm">
                      <button type="button" className="border-b border-forest/30 pb-0.5" onClick={() => openFile(certificate.filePath!)}>
                        Preview
                      </button>
                      <button type="button" className="border-b border-gold pb-0.5" onClick={() => openFile(certificate.filePath!)}>
                        Download
                      </button>
                    </div>
                  ) : (
                    <Link to={`/inquire?document=${encodeURIComponent(certificate.title)}`} className="mt-4 inline-block border-b border-gold pb-0.5 text-sm">
                      Request document
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>
        </div>
    </section>
  )
}
