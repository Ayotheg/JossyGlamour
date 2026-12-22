import { ArrowRight } from 'lucide-react'
import { emailLink, resolveBookingIntent, site } from '../../config/site.js'
import { useBooking } from '../../hooks/useBooking.js'
import Reveal from '../Reveal.jsx'

const serviceIntent = resolveBookingIntent('service')

function BookingCta() {
  const { openBooking } = useBooking()

  return (
    <section className="px-gutter pb-section-y">
      <Reveal className="mx-auto grid max-w-294 grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-end gap-6 rounded-[22px] bg-pink-500 px-[clamp(24px,6vw,88px)] py-[clamp(40px,7vw,96px)] tab:gap-10 tab:rounded-2xl text-white">
        <div className="flex flex-col gap-5">
          <div className="font-label text-label font-medium text-pink-100 uppercase">
            Book An Appointment
          </div>
          <h2 className="font-display text-[clamp(44px,6vw,84px)] leading-[0.95] font-bold tracking-[-0.045em]">
            Treat Yourself
          </h2>
        </div>
        <div className="flex flex-col gap-7">
          <p className="text-body text-pretty text-white">
            At Jossyglamour, we don’t just provide services we create
            experiences that make you feel confident, empowered, and absolutely
            beautiful. Let us help you express your unique style and showcase
            your inner glow!
          </p>
          <div className="flex flex-col flex-wrap gap-3 tab:flex-row">
            <button
              type="button"
              onClick={() => openBooking('service')}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-pill bg-black px-7.5 py-4.25 font-ui text-small font-semibold text-white transition-colors duration-(--dur-fast) hover:bg-white hover:text-black"
            >
              Book a Service
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <a
              href={emailLink(serviceIntent.subject, serviceIntent.message)}
              className="rounded-pill border border-white px-7 py-4 text-center font-ui text-small font-semibold text-white transition-colors duration-(--dur-fast) hover:bg-white hover:text-pink-500"
            >
              Email Us
            </a>
            <a
              href={site.phoneHref}
              className="rounded-pill border border-white px-7 py-4 text-center font-ui text-small font-semibold text-white transition-colors duration-(--dur-fast) hover:bg-white hover:text-pink-500"
            >
              Call Us
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default BookingCta
