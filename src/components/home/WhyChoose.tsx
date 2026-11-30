import { SectionLabel, SectionTitle } from '@/components/ui/Reveal'

const reasons = [
  ['Quality-focused sourcing', 'Each order starts from an agreed crop, grade and origin. Material that does not match is not substituted without telling the buyer.'],
  ['Independent laboratory testing', 'Testing is commissioned from an independent laboratory. The report belongs to the batch it describes.'],
  ['Bulk B2B supply', 'The catalogue is for manufacturers, packers and importers. There is no retail cart and no consumer checkout.'],
  ['Custom packaging options', 'Bag, liner and carton formats can be agreed, including a buyer’s label once the artwork and destination rules are confirmed.'],
  ['Transparent documentation', 'Specifications, test reports and export papers are shared against the order. They are not replaced by a slogan.'],
  ['Responsive communication', 'One point of contact follows the inquiry from the first specification through quotation, sample and shipment.'],
  ['Long-term business relationships', 'The aim is a repeatable specification and a record a buyer can audit, not a one-off lot with no paperwork.'],
]

export function WhyChoose() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <div className="shell">
        <SectionLabel>05 — Working with us</SectionLabel>
        <SectionTitle>A supplier built around the specification.</SectionTitle>
        <ol className="mt-14 border-y border-forest/10">
          {reasons.map(([title, copy], index) => (
            <li key={title} className="grid gap-4 border-b border-forest/10 py-8 last:border-b-0 md:grid-cols-12 md:gap-8">
              <span className="font-display text-3xl text-gold md:col-span-2">0{index + 1}</span>
              <h3 className="font-display text-2xl md:col-span-4">{title}</h3>
              <p className="text-sm leading-relaxed text-forest/75 md:col-span-6">{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
