import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type ScrollApi = {
  stop: () => void
  start: () => void
  scrollTo: (target: number | string, options?: { immediate?: boolean }) => void
}

let api: ScrollApi | null = null
let locks = 0

export function registerScroll(next: ScrollApi | null) {
  api = next
}

export function scrollPageTo(target: number | string, immediate = false) {
  if (api) {
    api.scrollTo(target, { immediate })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
    return
  }
  document.querySelector(target)?.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
}

export function lockScroll() {
  locks += 1
  document.documentElement.classList.add('scroll-lock')
  api?.stop()
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks === 0) {
    document.documentElement.classList.remove('scroll-lock')
    api?.start()
  }
}
