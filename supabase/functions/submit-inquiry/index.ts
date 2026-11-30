import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1'
import { z } from 'https://esm.sh/zod@3.24.2'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const schema = z.object({
  kind: z.enum(['inquiry', 'contact']),
  fullName: z.string().trim().min(2).max(120),
  companyName: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(6).max(40),
  country: z.string().trim().min(2).max(80),
  productSlug: z.string().max(120).optional().nullable(),
  productName: z.string().max(160).optional().nullable(),
  quantity: z.number().positive().max(1000000).optional().nullable(),
  quantityUnit: z.enum(['kg', 'metric tonnes']).optional().nullable(),
  packaging: z.string().max(160).optional().nullable(),
  destinationCountry: z.string().max(80).optional().nullable(),
  destinationPort: z.string().max(120).optional().nullable(),
  incoterm: z.enum(['FOB', 'FCA', 'CIF', 'Not Sure']).optional().nullable(),
  certifications: z.array(z.string().max(80)).max(12).optional(),
  requestSample: z.boolean().optional(),
  message: z.string().max(4000).optional().nullable(),
  specFilePath: z.string().regex(/^uploads\/[A-Za-z0-9._-]+$/).optional().nullable().or(z.literal('')),
  consent: z.literal(true),
  honeypot: z.string().max(0).optional().or(z.literal('')),
})

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  const supabase = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '')
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString()
  const { count } = await supabase.from('inquiries').select('id', { count: 'exact', head: true }).gte('created_at', since).eq('client_ip', ip)
  if ((count ?? 0) >= 5) return json({ error: 'Too many inquiries were sent from this network. Please wait and try again.' }, 429)

  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return json({ error: 'Please check the form and try again.' }, 400)
  const value = parsed.data
  if (value.kind === 'inquiry' && (!value.productName || !value.quantity || !value.destinationCountry)) {
    return json({ error: 'Please check the form and try again.' }, 400)
  }
  if (value.kind === 'contact' && (value.message || '').trim().length < 20) {
    return json({ error: 'Please check the form and try again.' }, 400)
  }

  const reference = `GG-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`
  const { error } = await supabase.from('inquiries').insert({
    reference,
    kind: value.kind,
    full_name: value.fullName,
    company_name: value.companyName,
    email: value.email.toLowerCase(),
    phone: value.phone,
    country: value.country,
    product_slug: value.productSlug || null,
    product_name: value.productName || null,
    quantity: value.quantity ?? null,
    quantity_unit: value.quantityUnit ?? null,
    packaging: value.packaging || null,
    destination_country: value.destinationCountry || null,
    destination_port: value.destinationPort || null,
    incoterm: value.incoterm || null,
    certifications: value.certifications || [],
    request_sample: Boolean(value.requestSample),
    message: value.message || '',
    spec_file_path: value.specFilePath || null,
    client_ip: ip,
  })
  if (error) return json({ error: 'The inquiry could not be saved.' }, 500)

  const resendKey = Deno.env.get('RESEND_API_KEY')
  const notify = Deno.env.get('INQUIRY_NOTIFY_EMAIL')
  const from = Deno.env.get('INQUIRY_FROM_EMAIL')
  if (resendKey && notify && from) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [notify],
        subject: `Inquiry ${reference}`,
        text: `${value.companyName}\n${value.fullName} · ${value.email}\n${value.productName || 'General enquiry'}\n${value.quantity || ''} ${value.quantityUnit || ''}\n${value.message || ''}`,
      }),
    })
    if (response.ok) await supabase.from('inquiries').update({ notified: true }).eq('reference', reference)
  }

  return json({ reference })
})
