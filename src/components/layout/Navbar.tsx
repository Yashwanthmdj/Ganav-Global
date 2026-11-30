import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useContent } from '@/lib/content'
import { lockScroll, unlockScroll } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const links = [
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/documents', label: 'Documents' },
  { to: '/contact', label: 'Contact' },
]

function Logo({ light, name }: { light: boolean; name: string }) {
  const [first, ...rest] = name.split(' ')
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${name}, home`}>
      <span className={cn('grid h-9 w-9 place-items-center border', light ? 'border-ivory/40' : 'border-forest/20')}>
        <span className="h-4 w-px bg-gold" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[13px] tracking-[0.22em]">{first.toUpperCase()}</span>
        <span className={cn('mt-1 block text-[9px] tracking-[0.18em]', light ? 'text-ivory/70' : 'text-mute')}>
          {rest.join(' ').toUpperCase()}
        </span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const location = useLocation()
  const { brand } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const onHero = location.pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top-hero')
      if (location.pathname !== '/' || !hero) {
        setScrolled(window.scrollY > 12)
        return
      }
      const spacer = hero.parentElement
      const distance = spacer?.classList.contains('pin-spacer') ? spacer.offsetHeight : hero.offsetHeight
      setScrolled(window.scrollY > distance - window.innerHeight * 0.85)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    lockScroll()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-ivory focus:px-4 focus:py-2">
        Skip to content
      </a>
      <header
        ref={(node) => {
          if (!node) return
          if (open) node.setAttribute('inert', '')
          else node.removeAttribute('inert')
        }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
          onHero ? 'bg-transparent text-ivory' : 'border-b border-forest/10 bg-ivory/90 text-forest backdrop-blur-md',
        )}
      >
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Logo light={onHero} name={brand.name} />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn('text-[12px] tracking-[0.16em] uppercase transition-opacity hover:opacity-100', isActive ? 'opacity-100' : 'opacity-75')
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button to="/inquire" variant="gold" className="hidden sm:inline-flex">
              Inquire Now
            </Button>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[70] overflow-y-auto bg-ink text-ivory">
          <div className="shell flex h-20 items-center justify-between">
            <Logo light name={brand.name} />
            <button type="button" className="grid h-11 w-11 place-items-center" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav className="shell flex flex-col gap-6 pb-16 pt-8" aria-label="Mobile">
            <Link to="/" className="font-display text-4xl" onClick={() => setOpen(false)}>
              Home
            </Link>
            {links.map((link, index) => (
              <Link key={link.to} to={link.to} className="font-display text-4xl" style={{ transitionDelay: `${index * 40}ms` }} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Button to="/inquire" variant="gold" className="mt-4 w-fit">
              Inquire Now
            </Button>
            <p className="mt-10 max-w-sm text-sm text-ivory/70">{brand.tagline}</p>
          </nav>
        </div>
      )}
    </>
  )
}
