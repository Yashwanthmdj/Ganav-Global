import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { countries, dialCodes, packagingOptions, certificationOptions } from '@/data/options'
import { useProducts } from '@/lib/catalog'
import { submitInquiry, uploadSpecFile, validateSpecFile } from '@/lib/inquiries'
import { dialPrefix, inquirySchema, type InquiryFormValues, type InquiryPayload } from '@/lib/schemas'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { SendDirect } from '@/components/ui/SendDirect'
import { isSupabaseConfigured } from '@/lib/supabase'

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="mt-2 text-sm text-[#8C3A32]" role="alert">
      {message}
    </p>
  )
}

export function InquirePage() {
  const products = useProducts()
  const [params] = useSearchParams()
  const started = useRef(Date.now())
  const [file, setFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState('')
  const [formError, setFormError] = useState('')
  const [reference, setReference] = useState('')
  const [handoff, setHandoff] = useState<{ payload: InquiryPayload; failure?: string } | null>(null)
  const requested = params.get('product') || ''
  const documentName = params.get('document') || ''
  const sample = params.get('sample') === '1'

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      dialCode: '+91',
      dialCodeOther: '',
      phone: '',
      country: '',
      productSlug: products.some((product) => product.slug === requested) ? requested : '',
      quantity: '',
      quantityUnit: 'metric tonnes',
      packaging: '',
      destinationCountry: '',
      destinationPort: '',
      incoterm: 'FOB',
      certifications: [],
      requestSample: sample,
      message: documentName ? `Please share: ${documentName}` : '',
      consent: false,
      honeypot: '',
    },
  })

  useEffect(() => {
    if (products.some((product) => product.slug === requested)) form.setValue('productSlug', requested)
  }, [products, requested, form])

  const onSubmit = async (values: InquiryFormValues) => {
    setFormError('')
    if (values.honeypot) {
      setFormError('The inquiry could not be sent.')
      return
    }
    if (Date.now() - started.current < 2500) {
      setFormError('Please take a moment to review the form, then send it again.')
      return
    }
    if (file) {
      const problem = validateSpecFile(file)
      if (problem) {
        setFileError(problem)
        return
      }
    }
    const product = products.find((item) => item.slug === values.productSlug)
    const payload: InquiryPayload = {
      kind: 'inquiry',
      fullName: values.fullName,
      companyName: values.companyName,
      email: values.email,
      phone: `${dialPrefix(values.dialCode, values.dialCodeOther)} ${values.phone}`.trim(),
      country: values.country,
      productSlug: values.productSlug,
      productName: product?.name || 'Not listed',
      quantity: Number(values.quantity),
      quantityUnit: values.quantityUnit,
      packaging: values.packaging,
      destinationCountry: values.destinationCountry,
      destinationPort: values.destinationPort || '',
      incoterm: values.incoterm,
      certifications: values.certifications,
      requestSample: values.requestSample,
      message: values.message || '',
      specFilePath: null,
      consent: true,
      honeypot: '',
    }
    if (!isSupabaseConfigured) {
      setHandoff({ payload })
      return
    }
    try {
      const specFilePath = file ? await uploadSpecFile(file) : null
      const result = await submitInquiry({ ...payload, specFilePath })
      setReference(result.reference)
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'The inquiry could not be saved.'
      setHandoff({ payload, failure: `${reason} You can still send it to us directly.` })
    }
  }

  if (reference) {
    return (
      <section className="bg-ivory pb-24 pt-36">
        <Seo path="/inquire" />
        <div className="shell max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Inquiry received</p>
          <h1 className="display mt-4 text-5xl md:text-6xl">Your reference is {reference}.</h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-forest/75">
            The inquiry is stored. Keep this reference for any follow-up. A reply is sent once someone has read the request. This page confirms only that the record was saved.
          </p>
        </div>
      </section>
    )
  }

  const errors = form.formState.errors

  return (
    <section className="bg-ivory pb-24 pt-32">
      <Seo path="/inquire" />
      <div className="shell grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Inquire' }]} />
          <h1 className="display text-[clamp(3rem,5vw,4.8rem)]">Tell us the specification.</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-forest/75">
            This form is for bulk supply. It asks for the product, the quantity and the destination so a quotation can be prepared against a real requirement.
          </p>
        </div>
        <div>
        {handoff && (
          <SendDirect payload={handoff.payload} failure={handoff.failure} fileName={file?.name} onEdit={() => setHandoff(null)} />
        )}
        <form className="grid gap-7" hidden={Boolean(handoff)} style={handoff ? { display: "none" } : undefined} onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="company-website">Company website</label>
            <input id="company-website" tabIndex={-1} autoComplete="off" {...form.register('honeypot')} />
          </div>
          <div className="grid gap-7 md:grid-cols-2">
            <label>
              <span className="label">Full name</span>
              <input className="field" autoComplete="name" aria-invalid={Boolean(errors.fullName)} {...form.register('fullName')} />
              <FieldError message={errors.fullName?.message} />
            </label>
            <label>
              <span className="label">Company name</span>
              <input className="field" autoComplete="organization" aria-invalid={Boolean(errors.companyName)} {...form.register('companyName')} />
              <FieldError message={errors.companyName?.message} />
            </label>
            <label>
              <span className="label">Business email</span>
              <input className="field" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} {...form.register('email')} />
              <FieldError message={errors.email?.message} />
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
                <input className="field" inputMode="tel" autoComplete="tel-national" aria-invalid={Boolean(errors.phone)} {...form.register('phone')} />
              </div>
              {form.watch('dialCode') === 'other' && (
                <input className="field mt-3" placeholder="+00" {...form.register('dialCodeOther')} />
              )}
              <FieldError message={errors.phone?.message || errors.dialCodeOther?.message} />
            </div>
            <label>
              <span className="label">Country</span>
              <input className="field" list="countries" autoComplete="country-name" aria-invalid={Boolean(errors.country)} {...form.register('country')} />
              <FieldError message={errors.country?.message} />
            </label>
            <label>
              <span className="label">Product</span>
              <select className="field" aria-invalid={Boolean(errors.productSlug)} {...form.register('productSlug')}>
                <option value="">Select a product</option>
                {products.map((product) => (
                  <option key={product.slug} value={product.slug}>
                    {product.name}
                  </option>
                ))}
                <option value="unlisted">Not listed — describe it below</option>
              </select>
              <FieldError message={errors.productSlug?.message} />
            </label>
            <label>
              <span className="label">Required quantity</span>
              <input className="field" inputMode="decimal" aria-invalid={Boolean(errors.quantity)} {...form.register('quantity')} />
              <FieldError message={errors.quantity?.message} />
            </label>
            <label>
              <span className="label">Quantity unit</span>
              <select className="field" {...form.register('quantityUnit')}>
                <option value="kg">kg</option>
                <option value="metric tonnes">metric tonnes</option>
              </select>
            </label>
            <label>
              <span className="label">Preferred packaging</span>
              <select className="field" aria-invalid={Boolean(errors.packaging)} {...form.register('packaging')}>
                <option value="">Select packaging</option>
                {packagingOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <FieldError message={errors.packaging?.message} />
            </label>
            <label>
              <span className="label">Destination country</span>
              <input className="field" list="countries" aria-invalid={Boolean(errors.destinationCountry)} {...form.register('destinationCountry')} />
              <FieldError message={errors.destinationCountry?.message} />
            </label>
            <label>
              <span className="label">Destination port</span>
              <input className="field" placeholder="Optional" {...form.register('destinationPort')} />
            </label>
            <label>
              <span className="label">Preferred Incoterm</span>
              <select className="field" {...form.register('incoterm')}>
                <option>FOB</option>
                <option>FCA</option>
                <option>CIF</option>
                <option>Not Sure</option>
              </select>
            </label>
          </div>
          <datalist id="countries">
            {countries.map((country) => (
              <option key={country} value={country} />
            ))}
          </datalist>
          <fieldset>
            <legend className="label">Certification requirements</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {certificationOptions.map((option) => (
                <label key={option} className="flex items-center gap-3 text-sm">
                  <input type="checkbox" value={option} {...form.register('certifications')} />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="flex items-center gap-3 text-sm">
            <input type="checkbox" {...form.register('requestSample')} />
            Request a sample
          </label>
          <label>
            <span className="label">Additional requirements</span>
            <textarea className="field" {...form.register('message')} />
          </label>
          <label>
            <span className="label">Specification document, optional</span>
            <input
              className="mt-2 block w-full text-sm"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx,application/pdf,image/png,image/jpeg,image/webp"
              onChange={(event) => {
                const next = event.target.files?.[0] || null
                setFile(next)
                setFileError(next ? validateSpecFile(next) || '' : '')
              }}
            />
            <FieldError message={fileError} />
          </label>
          <label className="flex items-start gap-3 text-sm leading-relaxed">
            <input type="checkbox" className="mt-1" aria-invalid={Boolean(errors.consent)} {...form.register('consent')} />
            <span>
              I agree to the processing of this inquiry as described in the <a className="border-b border-forest/30" href="/privacy">Privacy Policy</a>. The policy is a draft pending legal review.
            </span>
          </label>
          <FieldError message={errors.consent?.message} />
          {formError && (
            <p className="text-sm text-[#8C3A32]" role="alert">
              {formError}
            </p>
          )}
          <Button type="submit" variant="forest" disabled={form.formState.isSubmitting} className="w-fit">
            {form.formState.isSubmitting ? 'Sending inquiry…' : 'Send inquiry'}
          </Button>
        </form>
        </div>
      </div>
    </section>
  )
}
