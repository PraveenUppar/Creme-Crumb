/** Single source of truth for brand copy and contact details. */
export const brand = {
  name: 'Crème & Crumb',
  shortName: 'C&C',
  tagline: 'Baked slowly. Loved instantly.',
  description:
    'An artisan patisserie crafting celebration cakes, pastries and small bakes with real butter, seasonal fruit and a lot of patience.',
  currency: 'INR',
  locale: 'en-IN',
  contact: {
    phone: '+91 98765 43210',
    email: 'hello@cremeandcrumb.in',
    address: '12 Rose Garden Lane, Indiranagar, Bengaluru',
    hours: 'Tue – Sun · 9am – 9pm',
  },
  social: {
    instagram: '#',
    whatsapp: '#',
  },
} as const
