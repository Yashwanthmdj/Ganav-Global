import { Link } from 'react-router-dom'
import { useContent } from '@/lib/content'
import { hasPublishedAddress, addressLines, isEmail } from '@/config/brand'
import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'

export function PrivacyPage() {
  const { brand } = useContent()
  const email = isEmail(brand.email) ? brand.email : ''
  const address = hasPublishedAddress(brand) ? addressLines(brand).join(', ') : ''
  const sections = [
    {
      title: 'Status of this policy',
      body: `This is a draft prepared on ${brand.privacyUpdated}. It needs review by the business and by counsel before it is treated as published policy. Until that review, do not rely on it as a final statement of legal rights.`,
    },
    {
      title: 'Who we are',
      body: `${brand.legalName} operates this website to present bulk agricultural ingredients and to receive business inquiries. ${address ? `The business address on file is ${address}.` : 'A street address has not been published yet.'}`,
    },
    {
      title: 'Information we collect',
      body: 'If you use the inquiry or contact form, we collect the details you type: name, company, email, phone, country, product interest, quantity, packaging, destination, documents you choose to attach, and the message itself. The site also receives technical information that a host normally logs, such as a browser type and an IP address, where the hosting platform records it.',
    },
    {
      title: 'Inquiry information',
      body: 'Inquiry records are stored so the business can reply, prepare a quotation, send a sample, and keep the correspondence that belongs to an order. A reference number is created for each saved inquiry. The form is not a contract.',
    },
    {
      title: 'How information is used',
      body: 'Information is used to answer you, to check that a product can be supplied, to arrange testing and documents, and to meet accounting or export requirements that apply to a later order. It is not sold.',
    },
    {
      title: 'Cookies and analytics',
      body: 'The public site does not set analytics cookies in this build. The admin sign-in stores a session in the browser. If analytics are added later, this policy has to be updated before they are switched on.',
    },
    {
      title: 'How long information is kept',
      body: 'Inquiry records are kept while they are needed to respond, to complete an order, and to meet accounting and export requirements, and are then deleted or reduced. A precise retention schedule should be added after legal review.',
    },
    {
      title: 'Third-party services',
      body: 'The database and file storage are provided through Supabase when the project is connected. Email notification, when configured, is sent through Resend from a server-side function. Those providers process the information needed to perform that role. The service-role key never ships in the website.',
    },
    {
      title: 'How information is protected',
      body: 'Public visitors cannot read other customers’ inquiries, private documents, or admin tools. Database rules restrict those actions. This is a technical control, not a promise that no incident can occur.',
    },
    {
      title: 'International transfers',
      body: 'Supabase and Resend may process data outside India, depending on the project region you choose. The region should be written into this policy before it is published. Do not assume a region that has not been configured.',
    },
    {
      title: 'Your rights',
      body: 'You may ask for a copy of the inquiry information you submitted, ask for a correction, or ask for deletion where the law allows it and no export or accounting duty requires the record to be kept. The law that applies, including India’s Digital Personal Data Protection Act where it applies, should be confirmed by counsel.',
    },
    {
      title: 'Contact',
      body: email
        ? `Write to ${email} about this policy or about an inquiry record. Include the inquiry reference if you have one.`
        : 'A business email has not been published. Use the inquiry form and keep the reference number you receive.',
    },
    {
      title: 'Updates',
      body: 'When this draft is revised, the date at the top of the page will change. Material changes should be made before new collection begins, not after.',
    },
  ]

  return (
    <section className="bg-ivory pb-24 pt-32">
      <Seo path="/privacy" noIndex={brand.privacyDraft} />
      <div className="shell max-w-3xl">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} />
        {brand.privacyDraft && (
          <p className="border border-gold/60 bg-[#f4ecda] px-5 py-4 text-sm leading-relaxed">
            Draft for business and legal review. This page is not indexed and should not be treated as a published policy until that review is complete.
          </p>
        )}
        <h1 className="display mt-8 text-5xl md:text-6xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-mute">Draft date {brand.privacyUpdated}</p>
        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl">{section.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-forest/80">{section.body}</p>
            </section>
          ))}
        </div>
        <Link to="/contact" className="mt-12 inline-block border-b border-forest/30 pb-1 text-sm">
          Contact
        </Link>
      </div>
    </section>
  )
}
