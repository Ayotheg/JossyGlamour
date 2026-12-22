// Brand details from About.md. Keep in sync with the static tags in index.html.
export const site = {
  name: 'Jossyglamour',
  url: 'https://jossyglamour.com',
  title: 'Jossyglamour | Makeup, Fascinators & Headwear in Newcastle, UK',
  description:
    'Jossyglamour is a Newcastle-based beauty and fashion brand offering bridal makeup, custom fascinators, hats, gele, turbans, and personal styling for weddings and special events.',
  slogan: 'Endless Beauty Without Borders.',
  // Both are transparent copies made from public/resources/newLogoJossy.jpg.
  // `logo` is the monogram beside the wordmark, for the header; `logoFooter`
  // is the stacked logo with a cream wordmark, for the black footer.
  logo: '/logo.png',
  logoFooter: '/logo-footer.png',
  location: 'Newcastle, United Kingdom',
  phone: '+44 7587 975813',
  phoneHref: 'tel:+447587975813',
  email: 'info@jossyglamour.com',
  // Booking channels — see resolveBookingIntent(), whatsappLink(), and emailLink().
  whatsapp: 'https://wa.me/447587975813',
  // Optional: add a Calendly or Cal.com booking URL here to show a 4th option in the booking modal.
  calendly: '',
  instagram: 'https://instagram.com/jossyglamour',
  instagramHandle: '@jossyglamour',
  tiktok: 'https://www.tiktok.com/@newcastleglamheadwear',
  tiktokHandle: '@newcastleglamheadwear',
  hours: [
    { days: 'Monday – Friday', time: '11:00 am – 9:00 pm' },
    { days: 'Saturday – Sunday', time: '11:00 am – 5:00 pm' },
  ],
}

// Pre-filled booking intents shared between WhatsApp and Email.
const bookingPresets = {
  appointment: {
    title: 'Book an Appointment',
    subtitle:
      'Choose how you’d like to reach us — share your event date and the look you have in mind.',
    subject: 'Appointment Enquiry — Jossyglamour',
    message: 'Hi Jossyglamour, I would like to book an appointment.',
  },
  service: {
    title: 'Book a Service',
    subtitle:
      'Reach out on your preferred channel and we’ll confirm availability and details.',
    subject: 'Service Booking Enquiry — Jossyglamour',
    message: 'Hi Jossyglamour, I would like to book a service.',
  },
  consultation: {
    title: 'Book a Private Consultation',
    subtitle:
      'Let’s plan your one-on-one styling session, outfit, headwear, and accessories.',
    subject: 'One-on-One Styling Consultation — Jossyglamour',
    message:
      'Hi Jossyglamour, I would like to book a one-on-one personal styling consultation.',
  },
}

export function resolveBookingIntent(intent = 'appointment') {
  if (typeof intent === 'string') {
    return bookingPresets[intent] ?? {
      ...bookingPresets.service,
      message: intent,
    }
  }

  return {
    title: intent.title ?? bookingPresets.service.title,
    subtitle: intent.subtitle ?? bookingPresets.service.subtitle,
    subject: intent.subject ?? `${intent.title ?? 'Booking Enquiry'} — Jossyglamour`,
    message: intent.message ?? bookingPresets.service.message,
  }
}

// Pass a key of bookingPresets, or any other text to use it as the message.
export function whatsappLink(message) {
  const text = bookingPresets[message]?.message ?? message
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`
}

export function emailLink(subject, body) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${site.email}${query ? `?${query}` : ''}`
}
