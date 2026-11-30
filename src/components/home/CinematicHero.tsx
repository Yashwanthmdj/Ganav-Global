import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/Button'
import { WorldMap } from '@/components/map/WorldMap'
import { useMediaQuery, useReducedMotion } from '@/hooks/useMedia'
import { scrollPageTo } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const fields = '/images/hero/fields.webp'
const road = '/images/hero/road.webp'
const spices = '/images/hero/spices.webp'
const laboratory = '/images/hero/laboratory.webp'
const truck = '/images/hero/truck.webp'

const chapters = [
  { id: '01', label: 'Origin' },
  { id: '02', label: 'Journey' },
  { id: '03', label: 'Quality' },
  { id: '04', label: 'Markets' },
]

function Scrim() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/25" />
    </>
  )
}

function HeroCopy({ staticFrame = false }: { staticFrame?: boolean }) {
  return (
    <div className="relative z-10 h-full">
      <div className="shell relative h-full">
        <div className="absolute inset-x-0 bottom-16 max-w-3xl md:bottom-[16%]">
          <div className="scene-1">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold">Indian agricultural export</p>
            <h1 className="display mt-5 text-[clamp(3.1rem,6.4vw,6.4rem)] text-ivory">
              Rooted in India.
              <br />
              Delivered to the World.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
              Premium spices, botanical powders and natural ingredients. Carefully sourced, independently tested and prepared for global markets.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/products" variant="ivory">
                Explore Our Products
              </Button>
              <Button to="/inquire" variant="ghost">
                Send an Inquiry
              </Button>
            </div>
            {staticFrame && (
              <p className="mt-8 text-xs uppercase tracking-[0.18em] text-ivory/70">
                Sourced from nature · Quality in every batch · Connecting India to global markets
              </p>
            )}
          </div>
          {!staticFrame && (
            <>
              <div className="scene-2 pointer-events-none absolute inset-0 opacity-0">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">02 — The journey</p>
                <p className="display mt-4 text-[clamp(2.8rem,6vw,5.6rem)]">Sourced from Nature.</p>
              </div>
              <div className="scene-3 pointer-events-none absolute inset-0 opacity-0">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">03 — The standard</p>
                <p className="display mt-4 text-[clamp(2.8rem,6vw,5.6rem)]">Quality in Every Batch.</p>
              </div>
              <div className="scene-4 pointer-events-none absolute inset-0 opacity-0">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">04 — The destination</p>
                <p className="display mt-4 text-[clamp(2.6rem,5.4vw,5rem)]">Connecting India to Global Markets.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function CinematicHero() {
  const root = useRef<HTMLElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const chaptersRef = useRef<HTMLButtonElement[]>([])
  const reduced = useReducedMotion()
  const mobile = useMediaQuery('(max-width: 767px)')

  useEffect(() => {
    ;[fields, road, spices, laboratory, truck].forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  useEffect(() => {
    if (reduced || !root.current) return
    const context = gsap.context(() => {
      gsap.set('.scene-2, .scene-3, .scene-4, .hero-side, .hero-spices, .hero-lab, .hero-map', { opacity: 0 })
      gsap.set('.hero-truck', { xPercent: -55, scale: 0.78 })
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * (mobile ? 1.65 : 3.05))}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
            const index = self.progress < 0.24 ? 0 : self.progress < 0.5 ? 1 : self.progress < 0.76 ? 2 : 3
            chaptersRef.current.forEach((item, itemIndex) => item?.classList.toggle('is-active', itemIndex === index))
          },
        },
      })

      timeline.to('.hero-fields', { scale: 1.12, duration: 0.26 }, 0)
      timeline.to('.scene-1', { opacity: 0, duration: 0.08 }, 0.18)
      timeline.to('.hero-side', { opacity: 1, duration: 0.1 }, 0.18)
      timeline.to('.hero-fields', { opacity: 0, duration: 0.08 }, 0.26)
      timeline.fromTo('.hero-truck', { xPercent: -55, scale: 0.78 }, { xPercent: 16, scale: 1.12, duration: 0.32 }, 0.18)
      timeline.to('.hero-road, .hero-grass-image', { scale: 1.14, duration: 0.32 }, 0.18)
      timeline.to('.scene-2', { opacity: 1, duration: 0.06 }, 0.26)
      timeline.to('.scene-2', { opacity: 0, duration: 0.06 }, 0.46)
      timeline.to('.hero-spices', { opacity: 1, duration: 0.08 }, 0.48)
      timeline.to('.hero-side', { opacity: 0, duration: 0.08 }, 0.5)
      timeline.to('.scene-3', { opacity: 1, duration: 0.06 }, 0.52)
      timeline.to('.hero-spices', { scale: 1.08, duration: 0.16 }, 0.5)
      timeline.to('.hero-lab', { opacity: 1, duration: 0.1 }, 0.64)
      timeline.to('.scene-3', { opacity: 0, duration: 0.06 }, 0.76)
      timeline.to('.hero-map', { opacity: 1, duration: 0.1 }, 0.76)
      timeline.to('.scene-4', { opacity: 1, duration: 0.08 }, 0.82)
    }, root)
    return () => context.revert()
  }, [reduced, mobile])

  if (reduced) {
    return (
      <section id="top-hero" className="relative h-[100svh] overflow-hidden bg-ink text-ivory" aria-label="Introduction">
        <img src={road} alt="A rural road through green fields in warm evening light" className="absolute inset-0 h-full w-full object-cover" />
        <img src={truck} alt="" className="absolute bottom-[16%] left-[8%] w-[70%] max-w-xl md:w-[42%]" />
        <Scrim />
        <HeroCopy staticFrame />
      </section>
    )
  }

  return (
    <section id="top-hero" ref={root} className="relative h-[100svh] overflow-hidden bg-ink text-ivory" aria-label="Introduction">
      <div className="absolute inset-0 overflow-hidden">
        <img src={fields} alt="" className="hero-fields absolute inset-0 h-full w-full origin-center object-cover" />
        <div className="hero-side absolute inset-0">
          <img src={road} alt="" className="hero-road absolute inset-0 h-full w-full origin-center object-cover" />
          <img
            src={truck}
            alt=""
            className="hero-truck absolute bottom-[17%] left-[6%] w-[72%] max-w-[720px] md:w-[44%]"
            style={{ filter: 'sepia(0.18) saturate(0.82) contrast(1.04) drop-shadow(0 18px 16px rgba(20, 16, 8, 0.38))' }}
          />
          <div className="hero-grass pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[27%] overflow-hidden">
            <img
              src={road}
              alt=""
              className="hero-grass-image absolute bottom-0 left-0 h-[100svh] w-full max-w-none origin-bottom object-cover"
              style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 38%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 38%)' }}
            />
          </div>
        </div>
        <img src={spices} alt="" className="hero-spices absolute inset-0 h-full w-full object-cover opacity-0" />
        <img src={laboratory} alt="" className="hero-lab absolute inset-0 h-full w-full object-cover opacity-0" />
        <div className="hero-map absolute inset-0 bg-ink opacity-0">
          <div className="absolute inset-0 opacity-80">
            <WorldMap interactive={false} />
          </div>
        </div>
      </div>
      <Scrim />
      <HeroCopy />
      <button
        type="button"
        className="absolute right-5 top-24 z-20 text-[10px] uppercase tracking-[0.2em] text-ivory/80 hover:text-ivory md:right-10"
        onClick={() => scrollPageTo('#company')}
      >
        Skip introduction
      </button>
      <div className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[10px] uppercase tracking-[0.28em] text-ivory/75">Scroll</span>
        <span className="relative h-12 w-px bg-ivory/30">
          <span className="scroll-line absolute left-0 top-0 h-3 w-px bg-gold" />
        </span>
      </div>
      <ol className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 space-y-4 lg:block">
        {chapters.map((chapter, index) => (
          <li key={chapter.id}>
            <button
              type="button"
              ref={(node) => {
                if (node) chaptersRef.current[index] = node
              }}
              className={cn('chapter block text-left text-[10px] uppercase tracking-[0.2em] text-ivory/45', index === 0 && 'is-active')}
              onClick={() => scrollPageTo('#company')}
            >
              {chapter.id}
              <span className="mt-1 block">{chapter.label}</span>
            </button>
          </li>
        ))}
      </ol>
      <span ref={bar} className="absolute bottom-0 left-0 z-20 h-px w-full origin-left scale-x-0 bg-gold" />
    </section>
  )
}

void ScrollTrigger
