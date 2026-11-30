import { useState } from 'react'
import { cn } from '@/lib/utils'

interface SafeImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

export function SafeImage({ src, alt, className, priority = false }: SafeImageProps) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return <div className={cn('bg-[#e7e1d4]', className)} role="img" aria-label={alt} />
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
    />
  )
}
