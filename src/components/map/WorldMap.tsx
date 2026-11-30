import { useMemo, useState } from 'react'
import { feature } from 'topojson-client'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import type { GeometryCollection, Topology } from 'topojson-specification'
import atlas from 'world-atlas/countries-110m.json'
import { markets, origin } from '@/data/markets'
import { cn } from '@/lib/utils'

interface WorldMapProps {
  activeId?: string | null
  onHover?: (id: string | null) => void
  interactive?: boolean
  className?: string
}

type CountryFeature = Feature<Geometry, { name?: string }>

function curve(start: { x: number; y: number }, end: { x: number; y: number }) {
  const midX = (start.x + end.x) / 2
  const lift = Math.min(start.y, end.y) - 28 - Math.abs(end.x - start.x) * 0.12
  return `M ${start.x} ${start.y} Q ${midX} ${lift} ${end.x} ${end.y}`
}

export function WorldMap({ activeId, onHover, interactive = true, className }: WorldMapProps) {
  const [localActive, setLocalActive] = useState<string | null>(null)
  const active = activeId === undefined ? localActive : activeId
  const width = 960
  const height = 500

  const scene = useMemo(() => {
    const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>
    const collection = feature(topology, topology.objects.countries) as unknown as FeatureCollection
    const projection = geoNaturalEarth1().fitExtent(
      [
        [12, 18],
        [width - 12, height - 16],
      ],
      collection,
    )
    const path = geoPath(projection)
    const project = (coordinates: [number, number]) => {
      const point = projection(coordinates)
      return point ? { x: point[0], y: point[1] } : null
    }
    const countries = collection.features.flatMap((item) => {
      const d = path(item as CountryFeature)
      if (!d) return []
      return [{ id: String((item as CountryFeature).id ?? ''), d }]
    })
    const india = project(origin.coordinates)
    const points = markets.flatMap((market) => {
      const point = project(market.coordinates)
      return point ? [{ ...market, ...point }] : []
    })
    return { countries, india, points }
  }, [])

  const setActive = (id: string | null) => {
    if (activeId === undefined) setLocalActive(id)
    onHover?.(id)
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={cn('h-auto w-full', className)} role="img" aria-label="World map showing target trade routes from India">
      <rect width={width} height={height} fill="transparent" />
      {scene.countries.map((country) => (
        <path
          key={country.id}
          d={country.d}
          fill={country.id === '356' ? '#1c4a38' : '#14342a'}
          stroke={country.id === '356' ? '#C4A46B' : '#2c4d40'}
          strokeWidth={country.id === '356' ? 1.2 : 0.6}
        />
      ))}
      {scene.india &&
        scene.points.map((market) => (
          <path
            key={market.id}
            d={curve(scene.india!, market)}
            fill="none"
            stroke="#C4A46B"
            strokeWidth={active === market.id ? 1.8 : 1}
            className={cn('route', active && active !== market.id ? 'opacity-25' : 'opacity-90')}
            onMouseEnter={() => interactive && setActive(market.id)}
            onMouseLeave={() => interactive && setActive(null)}
          />
        ))}
      {scene.india && (
        <g>
          <circle cx={scene.india.x} cy={scene.india.y} r="4.5" fill="#C4A46B" />
          <text x={scene.india.x + 8} y={scene.india.y - 8} fill="#F8F6EF" fontSize="11" fontFamily="Manrope, sans-serif">
            India
          </text>
        </g>
      )}
      {scene.points.map((market) => (
        <g
          key={`${market.id}-dot`}
          onMouseEnter={() => interactive && setActive(market.id)}
          onMouseLeave={() => interactive && setActive(null)}
          className={interactive ? 'cursor-pointer' : undefined}
        >
          <circle cx={market.x} cy={market.y} r={active === market.id ? 5 : 3.2} fill={active === market.id ? '#F8F6EF' : '#C4A46B'} />
        </g>
      ))}
    </svg>
  )
}
