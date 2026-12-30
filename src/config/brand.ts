/**
 * Single place to rename the company and publish contact details.
 * Empty contact fields stay unpublished. The interface shows them as unavailable
 * rather than inventing a phone number, address or social profile.
 */
export const brand = {
  name: 'Ganav Global Export',
  legalName: 'Ganav Global Export',
  tagline: 'From Indian Roots to Global Markets.',
  shortDescription:
    'Premium spices, botanical powders and natural ingredients. Carefully sourced, independently tested and prepared for global markets.',
  email: 'ganavglobalexport@gmail.com',
  phone: '+91 85302 80062',
  whatsapp: '+91 85302 80062',
  hours: 'Monday to Friday, 9:30–18:30 IST',
  address: {
    line1: '851, Near Patharphod Darwaja',
    line2: 'Sharda Chowk, Jalalpura',
    city: 'Nagpur',
    region: 'Maharashtra',
    postalCode: '440002',
    country: 'India',
  },
  mapEmbedUrl: 'https://maps.google.com/maps?q=Patharphod%20Darwaja%2C%20Jalalpura%2C%20Nagpur%2C%20Maharashtra%20440002&z=15&output=embed',
  social: {
    linkedin: '',
    instagram: '',
  },
  privacyDraft: true,
  privacyUpdated: '30 November 2026',
}

export type BrandSettings = typeof brand

export function siteUrl() {
  return (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function telHref(phone: string) {
  const cleaned = phone.replace(/[^\d+]/g, '')
  return cleaned ? `tel:${cleaned}` : ''
}

export function whatsappHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return digits ? `https://wa.me/${digits}` : ''
}

export function addressLines(source: BrandSettings = brand) {
  const locality = [source.address.city, source.address.region, source.address.postalCode].filter(Boolean).join(', ')
  return [source.address.line1, source.address.line2, locality].filter(Boolean)
}

export function hasPublishedAddress(source: BrandSettings = brand) {
  return addressLines(source).length > 0
}

export function isMapEmbed(url: string) {
  return /^https:\/\/www\.google\.com\/maps\/embed\?/.test(url) || /^https:\/\/maps\.google\.com\/maps\?.*output=embed/.test(url)
}
