import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#12372A" />
      <g fill="none" stroke="#F8F6EF" strokeOpacity=".18" strokeWidth="1">
        <ellipse cx="24" cy="24" rx="7" ry="15" />
        <path d="M9 24h30" />
      </g>
      <path d="M35.5 16.5A13.5 13.5 0 1 0 37.5 24H26" fill="none" stroke="#C4A46B" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25.6 21.2c-.4-4.6 2.2-7.6 7.4-8.4.4 4.8-2.4 7.8-7.4 8.4z" fill="#9DB07E" />
      <path d="M25.6 21.2c1.6-2.4 3.4-4.4 5.6-6" fill="none" stroke="#12372A" strokeWidth=".9" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ light = false, name, className }: { light?: boolean; name: string; className?: string }) {
  const [first, ...rest] = name.split(' ')
  return (
    <Link to="/" className={cn('group flex items-center gap-3', className)} aria-label={`${name}, home`}>
      <LogoMark className={cn('h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-[-6deg]', light && 'ring-1 ring-ivory/25 rounded-[12px]')} />
      <span className="leading-none">
        <span className="block font-display text-[17px] font-bold tracking-[0.2em]">{first.toUpperCase()}</span>
        <span className={cn('mt-1.5 flex items-center gap-2 text-[9px] font-medium tracking-[0.32em]', light ? 'text-ivory/75' : 'text-mute')}>
          <span className="h-px w-3 bg-gold" />
          {rest.join(' ').toUpperCase()}
        </span>
      </span>
    </Link>
  )
}
