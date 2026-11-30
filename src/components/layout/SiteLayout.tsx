import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { useReducedMotion } from '@/hooks/useMedia'

export function SiteLayout() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const content = (
    <div key={location.pathname}>
      <Outlet />
    </div>
  )
  return (
    <>
      <Navbar />
      <main id="main">
        {reduced ? (
          content
        ) : (
          <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <Outlet />
          </motion.div>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
