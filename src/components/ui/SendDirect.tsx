import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail, MessageCircle, Paperclip, PencilLine } from 'lucide-react'
import { isEmail, whatsappHref } from '@/config/brand'
import { useContent } from '@/lib/content'
import { handoffSubject, handoffText, mailtoLink, whatsappLink } from '@/lib/handoff'
import type { InquiryPayload } from '@/lib/schemas'

interface SendDirectProps {
  payload: InquiryPayload
  /** Why saving did not happen, when it was tried and failed. */
  failure?: string
  fileName?: string
  onEdit: () => void
}

export function SendDirect({ payload, failure, fileName, onEdit }: SendDirectProps) {
  const { brand } = useContent()
  const heading = useRef<HTMLHeadingElement>(null)
  const [copied, setCopied] = useState(false)
  const text = handoffText(payload)
  const subject = handoffSubject(payload)
  const whatsapp = whatsappLink(whatsappHref(brand.whatsapp), text)
  const email = isEmail(brand.email) ? mailtoLink(brand.email, subject, text) : ''
  const noun = payload.kind === 'contact' ? 'message' : 'inquiry'

  useEffect(() => {
    heading.current?.focus()
  }, [])

  return (
    <div className="grid gap-7" aria-live="polite">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Not sent yet</p>
        <h2 ref={heading} tabIndex={-1} className="display mt-3 text-[clamp(2.2rem,4vw,3.4rem)] outline-none">
          One more step to send it.
        </h2>
        {failure && (
          <p className="mt-4 text-sm text-[#8C3A32]" role="alert">
            {failure}
          </p>
        )}
        <p className="mt-5 max-w-xl text-base leading-relaxed text-forest/80">
          Your {noun} has <strong className="font-semibold text-forest">not been sent yet</strong>. Choose WhatsApp or email below. Your details will be filled in, and the {noun} is sent only when you press send in the app that opens.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-forest px-6 py-4 text-[12px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-ink"
          >
            <MessageCircle className="h-4 w-4" /> Send by WhatsApp
          </a>
        )}
        {email && (
          <a
            href={email}
            className="inline-flex items-center gap-2 border border-forest/30 px-6 py-4 text-[12px] uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest"
          >
            <Mail className="h-4 w-4" /> Send by email
          </a>
        )}
      </div>

      {fileName && (
        <p className="flex items-start gap-3 border-l-2 border-gold bg-gold/10 px-4 py-3 text-sm leading-relaxed text-forest">
          <Paperclip className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Remember to attach your specification file, <strong className="font-semibold">{fileName}</strong>, in WhatsApp or your email before you send. It cannot be added automatically.
          </span>
        </p>
      )}

      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="label mb-0">Your details</span>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-forest/70 hover:text-forest"
            onClick={() => {
              navigator.clipboard?.writeText(text).then(() => {
                setCopied(true)
                window.setTimeout(() => setCopied(false), 1800)
              })
            }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy text'}
          </button>
        </div>
        <textarea
          readOnly
          value={text}
          rows={Math.min(16, text.split('\n').length + 1)}
          aria-label={`Text of your ${noun}`}
          className="mt-3 w-full resize-y border border-forest/15 bg-white p-4 font-mono text-[13px] leading-relaxed text-forest"
          onFocus={(event) => event.currentTarget.select()}
        />
        <p className="mt-2 text-xs text-mute">
          You can also copy this text and send it to {brand.email || 'us'}{brand.whatsapp ? ` or WhatsApp ${brand.whatsapp}` : ''}.
        </p>
      </div>

      <button type="button" onClick={onEdit} className="inline-flex w-fit items-center gap-2 border-b border-forest/30 pb-1 text-sm hover:border-forest">
        <PencilLine className="h-4 w-4" /> Edit the details
      </button>
    </div>
  )
}
