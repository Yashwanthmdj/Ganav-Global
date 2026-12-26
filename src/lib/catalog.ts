import { useEffect, useState } from 'react'
import { certificates as localCertificates, documents as localDocuments, type Certificate, type LibraryDocument } from '@/data/library'
import { products as localProducts, type Product, type Spec, type Category } from '@/data/products'
import { supabase } from '@/lib/supabase'

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function asSpecs(value: unknown): Spec[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return []
    const record = item as { label?: unknown; value?: unknown }
    if (typeof record.label !== 'string' || typeof record.value !== 'string') return []
    return [{ label: record.label, value: record.value }]
  })
}

function mapProduct(row: Record<string, unknown>): Product {
  return {
    slug: String(row.slug),
    name: String(row.name),
    category: String(row.category) as Category,
    summary: String(row.summary || ''),
    overview: String(row.overview || ''),
    botanicalName: row.botanical_name ? String(row.botanical_name) : null,
    origin: String(row.origin || 'India'),
    grades: String(row.grades || 'Available upon request'),
    specifications: asSpecs(row.specifications),
    testing: asStringArray(row.testing),
    packaging: asStringArray(row.packaging),
    storage: String(row.storage || 'Available upon request'),
    shelfLife: String(row.shelf_life || 'Available upon request'),
    moq: String(row.moq || 'Available upon request'),
    applications: asStringArray(row.applications),
    coa: String(row.coa || ''),
    image: String(row.image_path || ''),
    imageAlt: String(row.image_alt || row.name || 'Product'),
    featured: Boolean(row.featured),
    emphasis: Boolean(row.emphasis),
    sortOrder: Number(row.sort_order || 0),
  }
}

export function useProducts() {
  const [items, setItems] = useState<Product[]>(localProducts)
  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase
      .from('products')
      .select('*')
      .eq('published', true)
      .order('sort_order')
      .then(({ data, error }) => {
        if (cancelled || error || !data?.length) return
        const remote = data.map((row) => mapProduct(row as Record<string, unknown>))
        const slugs = new Set(remote.map((product) => product.slug))
        const merged = [...remote, ...localProducts.filter((product) => !slugs.has(product.slug))]
        setItems(merged.sort((a, b) => a.sortOrder - b.sortOrder))
      })
    return () => {
      cancelled = true
    }
  }, [])
  return items
}

function mapCertificate(row: Record<string, unknown>): Certificate {
  const status = row.status === 'verified' || row.status === 'pending' || row.status === 'upon_request' ? row.status : 'pending'
  const filePath = row.file_path ? String(row.file_path) : null
  return {
    id: String(row.id),
    title: String(row.title),
    authority: String(row.authority || ''),
    number: row.registration_number ? String(row.registration_number) : null,
    issued: row.issue_date ? String(row.issue_date) : null,
    expires: row.expiry_date ? String(row.expiry_date) : null,
    status: status === 'verified' && !filePath ? 'pending' : status,
    filePath,
    note: String(row.note || ''),
    sortOrder: Number(row.sort_order || 0),
  }
}

export function useCertificates() {
  const [items, setItems] = useState<Certificate[]>(localCertificates)
  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase
      .from('certificates')
      .select('*')
      .order('sort_order')
      .then(({ data, error }) => {
        if (cancelled || error || !data?.length) return
        setItems(data.map((row) => mapCertificate(row as Record<string, unknown>)))
      })
    return () => {
      cancelled = true
    }
  }, [])
  return items
}

function mapDocument(row: Record<string, unknown>): LibraryDocument {
  const visibility = row.visibility === 'public' || row.visibility === 'private' || row.visibility === 'upon_request' ? row.visibility : 'upon_request'
  return {
    id: String(row.id),
    title: String(row.title),
    category: String(row.category) as LibraryDocument['category'],
    summary: String(row.summary || ''),
    visibility,
    filePath: row.file_path ? String(row.file_path) : null,
    sortOrder: Number(row.sort_order || 0),
  }
}

export function useDocuments() {
  const [items, setItems] = useState<LibraryDocument[]>(localDocuments)
  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase
      .from('documents')
      .select('*')
      .neq('visibility', 'private')
      .order('sort_order')
      .then(({ data, error }) => {
        if (cancelled || error || !data?.length) return
        setItems(data.map((row) => mapDocument(row as Record<string, unknown>)))
      })
    return () => {
      cancelled = true
    }
  }, [])
  return items
}
