import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { useMediaQuery, useReducedMotion } from '@/hooks/useMedia'
import { AuthProvider } from '@/lib/auth'
import { ContentProvider } from '@/lib/content'
import { registerScroll } from '@/lib/scroll'
import { AboutPage } from '@/pages/AboutPage'
import { AdminCertificatesPage } from '@/pages/admin/AdminCertificatesPage'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AdminDocumentsPage } from '@/pages/admin/AdminDocumentsPage'
import { AdminGate, AdminLayout } from '@/pages/admin/AdminLayout'
import { AdminInquiriesPage } from '@/pages/admin/AdminInquiriesPage'
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage'
import { AdminProductEditPage, AdminProductsPage } from '@/pages/admin/AdminProductsPage'
import { AdminSettingsPage } from '@/pages/admin/AdminSettingsPage'
import { CertificatesPage } from '@/pages/CertificatesPage'
import { ContactPage } from '@/pages/ContactPage'
import { DocumentsPage } from '@/pages/DocumentsPage'
import { HomePage } from '@/pages/HomePage'
import { InquirePage } from '@/pages/InquirePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { ProductDetailPage } from '@/pages/ProductDetailPage'
import { ProductsPage } from '@/pages/ProductsPage'

function SmoothScroll({ children }: { children: ReactNode }) {
  const location = useLocation()
  const reduced = useReducedMotion()
  const finePointer = useMediaQuery('(pointer: fine)')
  const admin = location.pathname.startsWith('/admin')

  useEffect(() => {
    if (reduced || !finePointer || admin) {
      registerScroll(null)
      return
    }
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true })
    registerScroll(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      registerScroll(null)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reduced, finePointer, admin])

  useEffect(() => {
    window.scrollTo(0, 0)
    ScrollTrigger.refresh()
  }, [location.pathname])

  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ContentProvider>
          <SmoothScroll>
            <Routes>
              <Route element={<SiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/:slug" element={<ProductDetailPage />} />
                <Route path="certificates" element={<CertificatesPage />} />
                <Route path="documents" element={<DocumentsPage />} />
                <Route path="contact" element={<ContactPage />} />
                <Route path="inquire" element={<InquirePage />} />
                <Route path="privacy" element={<PrivacyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin" element={<AdminGate />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="products" element={<AdminProductsPage />} />
                  <Route path="products/:id" element={<AdminProductEditPage />} />
                  <Route path="certificates" element={<AdminCertificatesPage />} />
                  <Route path="documents" element={<AdminDocumentsPage />} />
                  <Route path="inquiries" element={<AdminInquiriesPage />} />
                  <Route path="settings" element={<AdminSettingsPage />} />
                </Route>
              </Route>
            </Routes>
          </SmoothScroll>
        </ContentProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
