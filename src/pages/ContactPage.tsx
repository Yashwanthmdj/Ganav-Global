import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { addressLines, hasPublishedAddress, isEmail, isMapEmbed, telHref, whatsappHref } from '@/config/brand'
import { countries, dialCodes } from '@/data/options'
import { useContent } from '@/lib/content'
import { submitInquiry } from '@/lib/inquiries'
import { contactSchema, dialPrefix, type ContactFormValues, type InquiryPayload } from '@/lib/schemas'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { SendDirect } from '@/components/ui/SendDirect'
import { isSupabaseConfigured } from '@/lib/supabase'

export function ContactPage() {
  const { brand } = useContent()
  const started = useRef(Date.now())
  const [reference, setReference] = useState('')
  const [formError, setFormError] = useState('')
  const [handoff, setHandoff] = useState<{ payload: InquiryPayload; failure?: string } | null>(null)
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      dialCode: '+91',
      dialCodeOther: '',
      phone: '',
      country: '',
      message: '',
      consent: false,
      honeypot: '',
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    setFormError('')
    if (values.honeypot || Date.now() - started.current < 2500) {
      setFormError('Please take a moment to review the message, then send it again.')
      return
    }
    const payload: InquiryPayload = {
      kind: 'contact',
      fullName: values.fullName,
      companyName: values.companyName,
      email: values.email,
      phone: `${dialPrefix(values.dialCode, values.dialCodeOther)} ${values.phone}`.trim(),
      country: values.country,
      productSlug: 'general',
      productName: 'General enquiry',
      quantity: null,
      quantityUnit: null,
      packaging: 'Not sure yet',
      destinationCountry: values.country,
      destinationPort: '',
      incoterm: 'Not Sure',
      certifications: [],
      requestSample: false,
      message: values.message,
      specFilePath: null,
      consent: true,
      honeypot: '',
    }
    if (!isSupabaseConfigured) {
      setHandoff({ payload })
      return
    }
    try {
      const result = await submitInquiry(payload)
      setReference(result.reference)
    } catch (error) {
      const reason = (error instanceof Error ? error.message : 'The message could not be saved.').replace(/inquiry/g, 'message').replace(/inquiries/g, 'messages')
      setHandoff({ payload, failure: `${reason} You can still send it to us directly.` })
    }
  }

  const email = isEmail(brand.email) ? brand.email : ''
  const phone = telHref(brand.phone)
  const whatsapp = whatsappHref(brand.whatsapp)
  const lines = hasPublishedAddress(brand) ? addressLines(brand) : []
  const map = isMapEmbed(brand.mapEmbedUrl) ? brand.mapEmbedUrl : ''
  const errors = form.formState.errors

  return (
    <section className="bg-ivory pb-24 pt-32">
      <Seo path="/contact" />
      <div className="shell grid gap-16 lg:grid-cols-2">
        <div>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <h1 className="display text-[clamp(3rem,6vw,5.4rem)]">Contact the desk.</h1>
          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Address</dt>
              <dd className="mt-2">{lines.length ? lines.join(', ') : 'Available on request'}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Email</dt>
              <dd className="mt-2">{email ? <a href={`mailto:${email}`}>{email}</a> : 'Available on request'}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Phone</dt>
              <dd className="mt-2">{phone ? <a href={phone}>{brand.phone}</a> : 'Available on request'}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">WhatsApp</dt>
              <dd className="mt-2">
                {whatsapp ? (
                  <a href={whatsapp} target="_blank" rel="noreferrer">
                    {brand.whatsapp}
                  </a>
                ) : (
                  'Available on request'
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Hours</dt>
              <dd className="mt-2">{brand.hours}</dd>
            </div>
            {(brand.social.linkedin || brand.social.instagram) && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-mute">Social</dt>
                <dd className="mt-2 flex gap-4">
                  {brand.social.linkedin && (
                    <a href={brand.social.linkedin} target="_blank" rel="noreferrer">
                      LinkedIn
                    </a>
                  )}
                  {brand.social.instagram && (
                    <a href={brand.social.instagram} target="_blank" rel="noreferrer">
                      Instagram
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
          {map ? (
            <iframe title="Map of the business address" src={map} className="mt-10 h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          ) : (
            lines.length > 0 && (
              <a className="mt-8 inline-block border-b border-forest/30 pb-1 text-sm" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(', '))}`} target="_blank" rel="noreferrer">
                Open the address in Google Maps
              </a>
            )
          )}
        </div>
        <div>
          {reference ? (
            <div>
              <h2 className="font-display text-4xl">Message stored.</h2>
              <p className="mt-4 text-forest/75">Reference {reference}. Use it if you write again.</p>
            </div>
          ) : (
            <>
            {handoff && <SendDirect payload={handoff.payload} failure={handoff.failure} onEdit={() => setHandoff(null)} />}
            <form className="grid gap-6" hidden={Boolean(handoff)} style={handoff ? { display: "none" } : undefined} onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" tabIndex={-1} autoComplete="off" {...form.register('honeypot')} />
              </div>
              <label>
                <span className="label">Full name</span>
                <input className="field" autoComplete="name" {...form.register('fullName')} />
                {errors.fullName && <p className="mt-2 text-sm text-[#8C3A32]">{errors.fullName.message}</p>}
              </label>
              <label>
                <span className="label">Company name</span>
                <input className="field" autoComplete="organization" {...form.register('companyName')} />
                {errors.companyName && <p className="mt-2 text-sm text-[#8C3A32]">{errors.companyName.message}</p>}
              </label>
              <label>
                <span className="label">Business email</span>
                <input className="field" type="email" autoComplete="email" {...form.register('email')} />
                {errors.email && <p className="mt-2 text-sm text-[#8C3A32]">{errors.email.message}</p>}
              </label>
              <div>
                <span className="label">Phone or WhatsApp</span>
                <div className="grid grid-cols-[9.5rem_1fr] gap-3">
                  <select className="field" {...form.register('dialCode')}>
                    {dialCodes.map((code) => (
                      <option key={code.value} value={code.value}>
                        {code.label}
                      </option>
                    ))}
                  </select>
                  <input className="field" {...form.register('phone')} />
                </div>
                {form.watch('dialCode') === 'other' && <input className="field mt-3" placeholder="+00" {...form.register('dialCodeOther')} />}
                {(errors.phone || errors.dialCodeOther) && <p className="mt-2 text-sm text-[#8C3A32]">{errors.phone?.message || errors.dialCodeOther?.message}</p>}
              </div>
              <label>
                <span className="label">Country</span>
                <input className="field" list="contact-countries" {...form.register('country')} />
                {errors.country && <p className="mt-2 text-sm text-[#8C3A32]">{errors.country.message}</p>}
              </label>
              <datalist id="contact-countries">
                {countries.map((country) => (
                  <option key={country} value={country} />
                ))}
              </datalist>
              <label>
                <span className="label">Message</span>
                <textarea className="field" {...form.register('message')} />
                {errors.message && <p className="mt-2 text-sm text-[#8C3A32]">{errors.message.message}</p>}
              </label>
              <label className="flex items-start gap-3 text-sm">
                <input type="checkbox" className="mt-1" {...form.register('consent')} />
                <span>
                  I agree to the processing of this message as described in the <a className="border-b border-forest/30" href="/privacy">Privacy Policy</a>. The policy is a draft pending legal review.
                </span>
              </label>
              {errors.consent && <p className="text-sm text-[#8C3A32]">{errors.consent.message}</p>}
              {formError && <p className="text-sm text-[#8C3A32]">{formError}</p>}
              <Button type="submit" disabled={form.formState.isSubmitting} className="w-fit">
                {form.formState.isSubmitting ? 'Sending…' : 'Send message'}
              </Button>
            </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
