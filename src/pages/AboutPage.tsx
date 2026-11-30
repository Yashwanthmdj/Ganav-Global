import { Seo } from '@/components/seo/Seo'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { SectionLabel } from '@/components/ui/Reveal'
import { useContent } from '@/lib/content'

const values = [
  ['Clarity', 'Say what the specification is, and say when something is not yet known.'],
  ['Care in sourcing', 'Name the crop and the supplier before the material is accepted.'],
  ['Consistency', 'Hold a batch to the specification that was agreed, not to a convenient substitute.'],
  ['Accountability', 'Keep the test report and the export file with the shipment they belong to.'],
]

export function AboutPage() {
  const { brand } = useContent()
  return (
    <>
      <Seo path="/about" image="/images/about/fields.webp" />
      <section className="relative flex min-h-[70vh] items-end bg-ink text-ivory">
        <img src="/images/about/fields.webp" alt="A straight road through agricultural fields at sunrise" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/20" />
        <div className="shell relative pb-16 pt-36">
          <Breadcrumbs light items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <h1 className="display max-w-4xl text-[clamp(3rem,7vw,6.2rem)]">An export house judged by the file, not the adjective.</h1>
        </div>
      </section>
      <section className="bg-ivory py-20 md:py-28">
        <div className="shell grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Introduction</SectionLabel>
            <p className="font-display text-3xl leading-snug">
              {brand.name} supplies spices, botanical powders and other natural ingredients from India to buyers who need the specification in writing.
            </p>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-forest/80 lg:col-span-6 lg:col-start-7">
            <p>
              The work is straightforward. Agree the crop, the grade and the documents. Prepare the lot. Have an independent laboratory test what was agreed. Ship with the papers that match the batch.
            </p>
            <p>
              This page does not offer a founding year, a client list or an award. Those facts will be published when they are real. What is published now is the way the business intends to work.
            </p>
          </div>
        </div>
      </section>
      <section className="grid bg-[#efece3] lg:grid-cols-2">
        <img src="/images/about/moringa.webp" alt="Moringa leaves in soft daylight" className="h-full max-h-[80vh] w-full object-cover" />
        <div className="flex flex-col justify-center gap-12 px-6 py-16 sm:px-12 lg:px-16">
          <div>
            <SectionLabel>Mission</SectionLabel>
            <p className="font-display text-3xl leading-snug">To supply agricultural ingredients that meet the specification agreed with each buyer, with testing and documents that can be checked.</p>
          </div>
          <div>
            <SectionLabel>Vision</SectionLabel>
            <p className="font-display text-3xl leading-snug">To be a dependable export partner for manufacturers who need consistent Indian spices and botanical powders.</p>
          </div>
        </div>
      </section>
      <section className="bg-ivory py-20">
        <div className="shell">
          <SectionLabel>Core values</SectionLabel>
          <ol className="mt-8 grid gap-10 md:grid-cols-4">
            {values.map(([title, copy]) => (
              <li key={title}>
                <h2 className="font-display text-2xl">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-forest/75">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-ivory pb-24">
        <div className="shell grid gap-16 lg:grid-cols-2">
          <article>
            <SectionLabel>Sourcing philosophy</SectionLabel>
            <p className="text-base leading-relaxed text-forest/80">
              Material is sourced from agricultural regions in India through growers and processors who can meet a written specification. A lot is identified before it is offered. If a crop cannot be matched, the answer is no, not a quiet replacement.
            </p>
          </article>
          <article>
            <SectionLabel>Quality commitment</SectionLabel>
            <p className="text-base leading-relaxed text-forest/80">
              Quality here means the batch matches what was agreed: identity, mesh, moisture and the laboratory panel named in the order. Results travel with the shipment. They are not summarised as a permanent claim on the website.
            </p>
          </article>
          <article>
            <SectionLabel>Sustainability objectives</SectionLabel>
            <p className="text-base leading-relaxed text-forest/80">
              These are objectives, not measured results. Agree the specification before milling so product is not made for a buyer who will reject it. Prefer bulk packaging over unnecessary retail packing. Send documents electronically unless a wet-ink original is required.
            </p>
          </article>
          <article>
            <SectionLabel>International business</SectionLabel>
            <p className="text-base leading-relaxed text-forest/80">
              Orders are quoted against a destination, an Incoterm and the documents that destination requires. Communication stays with one contact from inquiry to shipment. Target markets are named on the home page as intentions, not as a shipment history.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
