import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionLabel, SectionTitle } from '@/components/ui/Reveal'
import { useReducedMotion } from '@/hooks/useMedia'

const steps = [
  ['Send an inquiry', 'Tell us the product, quantity, destination and any certification you need.'],
  ['Confirm product specifications', 'We reply with what can be matched, and with anything that is still open.'],
  ['Receive quotation', 'The quotation names the grade, pack, Incoterm and validity.'],
  ['Approve samples', 'A sample is sent when you ask for one, against the same specification.'],
  ['Confirm order', 'The order records quantity, price basis, documents and delivery point.'],
  ['Complete quality testing', 'The agreed laboratory panel is run on the batch before release.'],
  ['Prepare export documents', 'Commercial and origin documents are assembled for the shipment.'],
  ['Arrange international shipment', 'The cargo is booked with the forwarder under the agreed Incoterm.'],
]

export function ExportProcess() {
  const line = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !line.current) return
    const tween = gsap.fromTo(
      line.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: line.current, start: 'top 80%', end: 'bottom 55%', scrub: true },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reduced])

  return (
    <section className="bg-ivory pb-24 md:pb-32">
      <div className="shell">
        <SectionLabel>06 — From inquiry to shipment</SectionLabel>
        <SectionTitle>A clear export process.</SectionTitle>
        <div className="relative mt-14">
          <span className="absolute left-0 right-0 top-0 hidden h-px bg-forest/15 md:block" />
          <span ref={line} className="absolute left-0 right-0 top-0 hidden h-px origin-left bg-gold md:block" style={{ transform: reduced ? 'scaleX(1)' : undefined }} />
          <ol className="grid gap-10 md:grid-cols-4">
            {steps.map(([title, copy], index) => (
              <li key={title} className="border-t border-forest/15 pt-6 md:border-0">
                <p className="font-display text-3xl text-gold">0{index + 1}</p>
                <h3 className="mt-4 font-display text-xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-forest/75">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

void ScrollTrigger
