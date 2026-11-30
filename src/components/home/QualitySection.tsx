import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Reveal, SectionLabel, SectionTitle } from '@/components/ui/Reveal'
import { SafeImage } from '@/components/ui/SafeImage'
import { useContent } from '@/lib/content'
import { useReducedMotion } from '@/hooks/useMedia'

const steps = [
  ['Responsible sourcing', 'The crop, region and supplier are identified before material is accepted for an order.'],
  ['Supplier verification', 'The supplier is asked for the registrations and product documents that apply to the destination.'],
  ['Processing', 'Cleaning, drying or milling follows the specification written for that order.'],
  ['Independent laboratory testing', 'A sample is sent to an independent laboratory for the test panel that was agreed.'],
  ['Batch approval', 'The batch moves forward only when the agreed results and a physical check are in hand.'],
  ['Food-grade packaging', 'The pack is the food-grade format named in the order. Label text is confirmed before filling.'],
  ['Export documentation', 'Invoice, packing list, certificate of origin and any agreed certificate are prepared for the shipment.'],
  ['Dispatch', 'The cargo is handed to the nominated forwarder under the agreed Incoterm.'],
]

const records = [
  'The batch test report',
  'Traceability back to the supplier record for that lot',
  'The Certificate of Analysis for that batch',
  'The specification that was agreed',
  'The packaging format',
  'The export documents for the shipment',
]

export function QualitySection() {
  const { home } = useContent()
  const line = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const [first, second] = home.qualityHeading.split('\n')

  useEffect(() => {
    if (reduced || !line.current) return
    const tween = gsap.fromTo(
      line.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: line.current.parentElement, start: 'top 70%', end: 'bottom 65%', scrub: true },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reduced])

  return (
    <section className="bg-[#f3f0e6] py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <SectionLabel>03 — Assurance</SectionLabel>
          <SectionTitle>
            {first}
            {second && (
              <>
                <br />
                {second}
              </>
            )}
          </SectionTitle>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-forest/75">
            A lot is intended to move through the sequence below before it leaves. A step counts only when the record for that batch exists.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <ol className="relative border-l border-forest/15">
            <span ref={line} className="absolute left-0 top-0 h-full w-px origin-top bg-gold" style={{ transform: reduced ? 'scaleY(1)' : undefined }} />
            {steps.map(([title, copy], index) => (
              <li key={title} className="relative pb-12 pl-10 last:pb-0">
                <span className="absolute left-0 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-gold" />
                <p className="text-[11px] tracking-[0.18em] text-mute">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-forest/75">{copy}</p>
              </li>
            ))}
          </ol>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden">
              <SafeImage src="/images/hero/laboratory.webp" alt="Spice samples arranged for testing on a laboratory bench" className="aspect-[4/5] w-full object-cover" />
            </div>
            <div className="mt-8">
              <h3 className="font-display text-2xl">What a buyer can ask to see</h3>
              <ul className="mt-5 space-y-3 text-sm text-forest/80">
                {records.map((record) => (
                  <li key={record} className="border-t border-forest/10 pt-3">
                    {record}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

void ScrollTrigger
