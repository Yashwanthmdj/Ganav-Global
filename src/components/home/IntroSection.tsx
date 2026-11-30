import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useMedia'
import { useContent } from '@/lib/content'
import { Reveal, SectionLabel, SectionTitle } from '@/components/ui/Reveal'

export function IntroSection() {
  const { home } = useContent()
  const frame = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [first, second] = home.introHeading.split('\n')

  useEffect(() => {
    if (reduced || !frame.current) return
    const tween = gsap.fromTo(
      frame.current,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: frame.current.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [reduced])

  return (
    <section id="company" className="scroll-mt-24 bg-ivory">
      <div className="grid min-h-[80vh] lg:grid-cols-2">
        <div className="relative min-h-[68vh] overflow-hidden bg-[#d9d3c4]">
          <div ref={frame} className="absolute inset-x-0 -top-[8%] h-[116%]">
            <img src="/images/about/crops.webp" alt="Young crop rows in warm morning light" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="flex items-center px-6 py-20 sm:px-10 lg:px-16 xl:px-24">
          <Reveal>
            <SectionLabel>01 — The company</SectionLabel>
            <SectionTitle>
              {first}
              {second && (
                <>
                  <br />
                  {second}
                </>
              )}
            </SectionTitle>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-forest/80">{home.introBody}</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/80">{home.introSupport}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

void ScrollTrigger
