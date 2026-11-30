import { z } from 'zod'
import { incoterms, quantityUnits } from '@/data/options'

const phone = z
  .string()
  .trim()
  .min(6, 'Enter a phone or WhatsApp number.')
  .max(20)
  .refine((value) => {
    const digits = value.replace(/\D/g, '')
    return digits.length >= 6 && digits.length <= 14
  }, 'Enter the number without the country code.')

export const inquirySchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name.').max(120),
    companyName: z.string().trim().min(2, 'Enter the company name.').max(160),
    email: z.string().trim().email('Enter a valid business email.').max(160),
    dialCode: z.string().min(1, 'Choose a country code.'),
    dialCodeOther: z.string().trim().optional().or(z.literal('')),
    phone,
    country: z.string().trim().min(2, 'Enter your country.').max(80),
    productSlug: z.string().min(1, 'Select a product.'),
    quantity: z.string().trim().min(1, 'Enter the quantity.'),
    quantityUnit: z.enum(quantityUnits),
    packaging: z.string().min(1, 'Select a packaging preference.'),
    destinationCountry: z.string().trim().min(2, 'Enter the destination country.').max(80),
    destinationPort: z.string().trim().max(120).optional().or(z.literal('')),
    incoterm: z.enum(incoterms),
    certifications: z.array(z.string().max(80)).max(12),
    requestSample: z.boolean(),
    message: z.string().trim().max(4000).optional().or(z.literal('')),
    consent: z.boolean().refine((value) => value, { message: 'Consent is required before an inquiry can be sent.' }),
    honeypot: z.string().max(0, 'This form could not be sent.').optional().or(z.literal('')),
  })
  .superRefine((value, ctx) => {
    const quantity = Number(value.quantity)
    if (!Number.isFinite(quantity) || quantity <= 0) {
      ctx.addIssue({ code: 'custom', path: ['quantity'], message: 'Enter a quantity greater than zero.' })
    }
    if (value.dialCode === 'other' && !/^\+\d{1,4}$/.test(value.dialCodeOther || '')) {
      ctx.addIssue({ code: 'custom', path: ['dialCodeOther'], message: 'Enter a country code such as +91.' })
    }
  })

export const contactSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name.').max(120),
    companyName: z.string().trim().min(2, 'Enter the company name.').max(160),
    email: z.string().trim().email('Enter a valid business email.').max(160),
    dialCode: z.string().min(1, 'Choose a country code.'),
    dialCodeOther: z.string().trim().optional().or(z.literal('')),
    phone,
    country: z.string().trim().min(2, 'Enter your country.').max(80),
    message: z.string().trim().min(20, 'Tell us a little more, in at least a sentence.').max(4000),
    consent: z.boolean().refine((value) => value, { message: 'Consent is required before a message can be sent.' }),
    honeypot: z.string().max(0, 'This form could not be sent.').optional().or(z.literal('')),
  })
  .superRefine((value, ctx) => {
    if (value.dialCode === 'other' && !/^\+\d{1,4}$/.test(value.dialCodeOther || '')) {
      ctx.addIssue({ code: 'custom', path: ['dialCodeOther'], message: 'Enter a country code such as +91.' })
    }
  })

export type InquiryFormValues = z.infer<typeof inquirySchema>
export type ContactFormValues = z.infer<typeof contactSchema>

export interface InquiryPayload {
  kind: 'inquiry' | 'contact'
  fullName: string
  companyName: string
  email: string
  phone: string
  country: string
  productSlug: string
  productName: string
  quantity: number | null
  quantityUnit: 'kg' | 'metric tonnes' | null
  packaging: string
  destinationCountry: string
  destinationPort: string
  incoterm: 'FOB' | 'FCA' | 'CIF' | 'Not Sure'
  certifications: string[]
  requestSample: boolean
  message: string
  specFilePath: string | null
  consent: true
  honeypot: string
}

export function dialPrefix(code: string, other?: string) {
  return code === 'other' ? other || '' : code
}
