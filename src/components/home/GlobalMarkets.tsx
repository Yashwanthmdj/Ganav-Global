import { useState } from 'react'
import { markets } from '@/data/markets'
import { useContent } from '@/lib/content'
import { WorldMap } from '@/components/map/WorldMap'
import { SectionLabel, SectionTitle } from '@/components/ui/Reveal'

export function GlobalMarkets() {
  const { home } = useContent()
  const [active, setActive] = useState<string | null>(null)
  const [first, second] = home.marketsHeading.split('\n')

  return (
    <section className="bg-ink py-24 text-ivory md:py-32">
      <div className="shell">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionLabel light>04 — Markets</SectionLabel>
            <SectionTitle light>
              {first}
              {second && (
                <>
                  <br />
                  {second}
                </>
              )}
            </SectionTitle>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ivory/70">{home.marketsSupport}</p>
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <WorldMap activeId={active} onHover={setActive} />
          <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
            {markets.map((market) => (
              <li key={market.id}>
                <button
                  type="button"
                  className="flex w-full items-baseline justify-between gap-4 py-4 text-left"
                  onMouseEnter={() => setActive(market.id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(market.id)}
                  onBlur={() => setActive(null)}
                >
                  <span>
                    <span className="block font-display text-xl">{market.name}</span>
                    <span className="mt-1 block text-xs text-ivory/55">{market.city}</span>
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-gold">Target market</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
