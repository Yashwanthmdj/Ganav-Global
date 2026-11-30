import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useMedia'
import { cn } from '@/lib/utils'

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cn('mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em]', light ? 'text-gold' : 'text-mute')}>
      <span className="h-px w-8 bg-gold" />
      {children}
    </p>
  )
}

export function SectionTitle({ children, light = false, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <h2 className={cn('display text-[clamp(2.5rem,5.4vw,4.8rem)]', light ? 'text-ivory' : 'text-forest', className)}>
      {children}
    </h2>
  )
}
