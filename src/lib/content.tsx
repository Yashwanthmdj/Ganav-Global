import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { brand, type BrandSettings } from '@/config/brand'
import { homeCopy, seoDefaults } from '@/data/content'
import { supabase } from '@/lib/supabase'

type HomeContent = typeof homeCopy
type SeoMap = Record<string, { title: string; description: string }>

interface ContentValue {
  brand: BrandSettings
  home: HomeContent
  seo: SeoMap
}

const ContentContext = createContext<ContentValue>({
  brand,
  home: homeCopy,
  seo: seoDefaults,
})

function text(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value : fallback
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const location = useLocation()
  const [value, setValue] = useState<ContentValue>({ brand, home: homeCopy, seo: seoDefaults })

  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    Promise.all([
      supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('seo_pages').select('path, title, description'),
    ]).then(([settingsResult, seoResult]) => {
      if (cancelled) return
      const row = settingsResult.data as Record<string, unknown> | null
      const nextBrand: BrandSettings = row
        ? {
            ...brand,
            name: text(row.company_name, brand.name),
            legalName: text(row.legal_name, brand.legalName),
            email: text(row.email, brand.email),
            phone: text(row.phone, brand.phone),
            whatsapp: text(row.whatsapp, brand.whatsapp),
            hours: text(row.hours, brand.hours),
            mapEmbedUrl: text(row.map_embed_url, brand.mapEmbedUrl),
            address: {
              line1: text(row.address_line1, brand.address.line1),
              line2: text(row.address_line2, brand.address.line2),
              city: text(row.city, brand.address.city),
              region: text(row.region, brand.address.region),
              postalCode: text(row.postal_code, brand.address.postalCode),
              country: text(row.country, 'India'),
            },
            social: {
              linkedin: text(row.linkedin, brand.social.linkedin),
              instagram: text(row.instagram, brand.social.instagram),
            },
          }
        : brand
      const homepage = (row?.homepage || {}) as Record<string, unknown>
      const nextHome = { ...homeCopy }
      ;(Object.keys(homeCopy) as Array<keyof HomeContent>).forEach((key) => {
        nextHome[key] = text(homepage[key], homeCopy[key])
      })
      const nextSeo = { ...seoDefaults }
      if (!seoResult.error && seoResult.data) {
        seoResult.data.forEach((page) => {
          if (page.title && page.description) nextSeo[page.path] = { title: page.title, description: page.description }
        })
      }
      setValue({ brand: nextBrand, home: nextHome, seo: nextSeo })
    })
    return () => {
      cancelled = true
    }
  }, [location.pathname])

  const memo = useMemo(() => value, [value])
  return <ContentContext.Provider value={memo}>{children}</ContentContext.Provider>
}

export function useContent() {
  return useContext(ContentContext)
}
