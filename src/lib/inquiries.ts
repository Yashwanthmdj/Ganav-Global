import type { InquiryPayload } from '@/lib/schemas'
import { isSupabaseConfigured, supabase, supabaseAnonKey, supabaseUrl } from '@/lib/supabase'

const NOT_CONNECTED =
  'Inquiries are not connected yet. Add the Supabase URL and anon key, apply the database script, and try again. Nothing was saved.'

const ALLOWED_TYPES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

export function validateSpecFile(file: File) {
  if (!ALLOWED_TYPES.has(file.type)) {
    return 'Upload a PDF, Word document, or an image (JPG, PNG, WebP).'
  }
  if (file.size > 8 * 1024 * 1024) {
    return 'The file must be 8 MB or smaller.'
  }
  return null
}

export async function uploadSpecFile(file: File) {
  if (!supabase) throw new Error(NOT_CONNECTED)
  const extension = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin'
  const path = `uploads/${crypto.randomUUID()}.${extension}`
  const { error } = await supabase.storage.from('inquiries').upload(path, file, {
    contentType: file.type,
    upsert: false,
  })
  if (error) throw new Error('The specification file could not be uploaded. The inquiry was not saved.')
  return path
}

function messageForStatus(status: number, body: { error?: string }) {
  if (status === 429) return 'Too many inquiries were sent from this network. Please wait about an hour and try again.'
  if (status === 400) return body.error || 'Please check the form and try again.'
  return body.error || 'The inquiry could not be saved.'
}

function messageForRpc(message: string) {
  const lower = message.toLowerCase()
  if (lower.includes('rate_limited')) return 'Too many inquiries were sent for this email. Please wait about an hour and try again.'
  if (lower.includes('invalid_')) return 'Please check the form and try again.'
  return 'The inquiry could not be saved.'
}

export async function submitInquiry(payload: InquiryPayload) {
  if (!isSupabaseConfigured || !supabase) throw new Error(NOT_CONNECTED)

  let functionMissing = false
  try {
    const response = await fetch(`${supabaseUrl()}/functions/v1/submit-inquiry`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${supabaseAnonKey()}`,
        apikey: supabaseAnonKey(),
      },
      body: JSON.stringify(payload),
    })
    const body = (await response.json().catch(() => ({}))) as { reference?: string; error?: string }
    if (response.ok && body.reference) return { reference: body.reference }
    if (response.status === 404) functionMissing = true
    else throw new Error(messageForStatus(response.status, body))
  } catch (error) {
    if (error instanceof TypeError) functionMissing = true
    else throw error
  }

  if (!functionMissing) throw new Error('The inquiry could not be saved.')

  const { data, error } = await supabase.rpc('submit_inquiry', { payload })
  if (error) throw new Error(messageForRpc(error.message))
  const reference = (data as { reference?: string } | null)?.reference
  if (!reference) throw new Error('The inquiry could not be saved.')
  return { reference }
}
