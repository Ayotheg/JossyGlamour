import { useCallback, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Mail,
  Phone,
  X,
} from 'lucide-react'
import {
  emailLink,
  resolveBookingIntent,
  site,
  whatsappLink,
} from '../config/site.js'
import { BookingContext } from '../hooks/useBooking.js'
import { WhatsApp } from './BrandIcons.jsx'

export function BookingProvider({ children }) {
  const [intent, setIntent] = useState(null)

  const openBooking = useCallback((nextIntent = 'appointment') => {
    setIntent(resolveBookingIntent(nextIntent))
  }, [])

  const closeBooking = useCallback(() => {
    setIntent(null)
  }, [])

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      {intent && <BookingModal intent={intent} onClose={closeBooking} />}
    </BookingContext.Provider>
  )
}

function BookingModal({ intent, onClose }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback if clipboard permissions are restricted
      const input = document.createElement('input')
      input.value = site.email
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-[3px] tab:items-center tab:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="w-full max-w-116 animate-fade-up overflow-hidden rounded-xl border border-line-pink bg-white shadow-[0_32px_80px_-24px_rgb(0_0_0/0.45)] [animation-duration:0.25s] tab:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-charcoal/8 px-6 pt-6 pb-5">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-micro font-semibold text-pink-500 uppercase">
              Choose how to reach us
            </span>
            <h2
              id="booking-modal-title"
              className="font-display text-[26px] leading-[1.1] font-bold tracking-[-0.03em] text-black"
            >
              {intent.title}
            </h2>
            <p className="mt-1 text-small leading-relaxed text-pretty text-charcoal">
              {intent.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking options"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-charcoal/14 text-charcoal transition-colors duration-(--dur-fast) hover:border-black hover:bg-black hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 p-6">
          {/* WhatsApp */}
          <a
            href={whatsappLink(intent.message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="group flex items-center gap-3.5 rounded-md border border-pink-500/25 bg-pink-50/70 p-4 transition-colors duration-(--dur-fast) hover:border-pink-500 hover:bg-pink-50"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-pink-500 text-white">
              <WhatsApp className="size-5" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-2 font-ui text-small font-semibold text-black">
                Message on WhatsApp
                <span className="rounded-pill bg-pink-500/12 px-2 py-0.5 font-label text-[10px] font-semibold tracking-[0.08em] text-pink-500 uppercase">
                  Fastest
                </span>
              </span>
              <span className="text-[13px] text-charcoal">
                Opens WhatsApp with a pre-filled enquiry
              </span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-pink-500 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          {/* Email + one-click Copy */}
          <div className="flex items-stretch overflow-hidden rounded-md border border-charcoal/12 bg-white transition-colors duration-(--dur-fast) hover:border-pink-500/45">
            <a
              href={emailLink(intent.subject, intent.message)}
              onClick={onClose}
              className="group flex min-w-0 flex-1 items-center gap-3.5 p-4 transition-colors duration-(--dur-fast) hover:bg-blush"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-black text-white">
                <Mail className="size-5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-ui text-small font-semibold text-black">
                  Send an Email
                </span>
                <span className="truncate text-[13px] text-charcoal">
                  {site.email}
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email address copied' : `Copy ${site.email}`}
              title={copied ? 'Copied!' : 'Copy email address'}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 border-l border-charcoal/10 px-3.5 font-ui text-xs font-semibold text-charcoal transition-colors duration-(--dur-fast) hover:bg-pink-50 hover:text-pink-500"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-pink-500" aria-hidden="true" />
                  <span className="text-pink-500">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Call */}
          <a
            href={site.phoneHref}
            onClick={onClose}
            className="group flex items-center gap-3.5 rounded-md border border-charcoal/12 bg-white p-4 transition-colors duration-(--dur-fast) hover:border-pink-500/45 hover:bg-blush"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-charcoal/15 bg-blush text-black">
              <Phone className="size-4.5" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-ui text-small font-semibold text-black">
                Call Us Directly
              </span>
              <span className="text-[13px] text-charcoal">{site.phone}</span>
            </span>
            <ArrowUpRight
              className="size-4 shrink-0 text-charcoal/60 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink-500"
              aria-hidden="true"
            />
          </a>

          {/* Optional Calendly slot — renders automatically if site.calendly is configured */}
          {site.calendly && (
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="group flex items-center gap-3.5 rounded-md border border-charcoal/12 bg-white p-4 transition-colors duration-(--dur-fast) hover:border-pink-500/45 hover:bg-blush"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-charcoal/15 bg-blush text-black">
                <Calendar className="size-4.5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-ui text-small font-semibold text-black">
                  Schedule a Time Slot
                </span>
                <span className="text-[13px] text-charcoal">
                  Pick a date &amp; time on our calendar
                </span>
              </span>
              <ArrowUpRight
                className="size-4 shrink-0 text-charcoal/60 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-pink-500"
                aria-hidden="true"
              />
            </a>
          )}
        </div>

        <div className="border-t border-charcoal/8 bg-blush/70 px-6 py-3.5 font-meta text-xs text-charcoal">
          {site.location} · Open 7 days ({site.hours[0].time} Mon–Fri,{' '}
          {site.hours[1].time} Sat–Sun)
        </div>
      </div>
    </div>
  )
}
