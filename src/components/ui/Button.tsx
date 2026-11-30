import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useMedia'

type Variant = 'forest' | 'gold' | 'ghost' | 'ivory' | 'outline'

const variants: Record<Variant, string> = {
  forest: 'bg-forest text-ivory hover:bg-ink',
  gold: 'bg-gold text-ink hover:bg-[#d4bc86]',
  ghost: 'border border-ivory/50 text-ivory hover:border-ivory',
  ivory: 'bg-ivory text-forest hover:bg-white',
  outline: 'border border-forest/25 text-forest hover:border-forest',
}

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  variant?: Variant
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Button({ children, to, href, variant = 'forest', className, type = 'button', disabled, onClick }: ButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const classes = cn(
    'inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] transition-colors disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    className,
  )

  const move = (event: React.MouseEvent) => {
    if (reduced || disabled || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - (rect.left + rect.width / 2)
    const y = event.clientY - (rect.top + rect.height / 2)
    ref.current.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`
  }
  const reset = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  if (to) {
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} to={to} className={classes} onMouseMove={move} onMouseLeave={reset} onClick={onClick}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} onMouseMove={move} onMouseLeave={reset} onClick={onClick}>
        {children}
      </a>
    )
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} className={classes} disabled={disabled} onMouseMove={move} onMouseLeave={reset} onClick={onClick}>
      {children}
    </button>
  )
}
