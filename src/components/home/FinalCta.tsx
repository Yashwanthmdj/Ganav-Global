import { Button } from '@/components/ui/Button'
import { useContent } from '@/lib/content'

export function FinalCta() {
  const { home } = useContent()
  return (
    <section className="bg-forest py-24 text-ivory md:py-32">
      <div className="shell max-w-4xl">
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">07 — Begin</p>
        <h2 className="display mt-5 text-[clamp(2.8rem,6vw,5.4rem)]">{home.ctaHeading}</h2>
        <p className="mt-6 max-w-xl text-lg text-ivory/80">{home.ctaSupport}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button to="/inquire" variant="gold">
            Request a Quotation
          </Button>
          <Button to="/contact" variant="ghost">
            Contact Our Team
          </Button>
        </div>
      </div>
    </section>
  )
}
