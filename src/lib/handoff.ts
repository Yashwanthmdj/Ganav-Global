import type { InquiryPayload } from '@/lib/schemas'

function lines(pairs: Array<[string, string | null | undefined]>) {
  return pairs
    .filter(([, value]) => typeof value === 'string' && value.trim() !== '')
    .map(([label, value]) => `${label}: ${(value as string).trim()}`)
}

/** Plain-text version of an inquiry, one "Label: value" per line, empty values left out. */
export function handoffText(payload: InquiryPayload) {
  const contact = lines([
    ['Name', payload.fullName],
    ['Company', payload.companyName],
    ['Email', payload.email],
    ['Phone', payload.phone],
    ['Country', payload.country],
  ])

  if (payload.kind === 'contact') {
    const message = payload.message.trim()
    return [...contact, ...(message ? [`Message: ${message}`] : [])].join('\n')
  }

  const quantity = payload.quantity != null && Number.isFinite(payload.quantity) ? `${payload.quantity} ${payload.quantityUnit ?? ''}` : ''
  const destination = [payload.destinationCountry, payload.destinationPort].map((part) => part.trim()).filter(Boolean).join(', ')
  const order = lines([
    ['Product', payload.productSlug === 'unlisted' ? 'Not listed (see message)' : payload.productName],
    ['Quantity', quantity],
    ['Packaging', payload.packaging],
    ['Destination', destination],
    ['Incoterm', payload.incoterm],
    ['Certification requirements', payload.certifications.join(', ')],
    ['Sample requested', payload.requestSample ? 'Yes' : 'No'],
  ])
  const message = payload.message.trim()
  return [...contact, ...order, ...(message ? [`Message: ${message}`] : [])].join('\n')
}

export function handoffSubject(payload: InquiryPayload) {
  if (payload.kind === 'contact') return `Contact: ${payload.companyName || payload.fullName}`.trim()
  const product = payload.productSlug === 'unlisted' ? 'Product not listed' : payload.productName
  return `Inquiry: ${product} - ${payload.companyName || payload.fullName}`
}

export function whatsappLink(base: string, text: string) {
  return base ? `${base}?text=${encodeURIComponent(text)}` : ''
}

export function mailtoLink(email: string, subject: string, text: string) {
  if (!email) return ''
  // Mail clients expect CRLF line breaks in a mailto body (RFC 6068).
  const body = text.replace(/\r?\n/g, '\r\n')
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
