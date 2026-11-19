export const ENDPOINTS = {
  auth: {
    session: '/auth/session',
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    forgotPassword: '/auth/forgot-password',
    resetPassword: '/auth/reset-password',
    profile: '/auth/profile',
  },
  bookings: {
    list: '/bookings',
    detail: (id: string) => `/bookings/${id}`,
    create: '/bookings',
    cancel: (id: string) => `/bookings/${id}/cancel`,
  },
  memberships: {
    list: '/memberships',
    detail: (id: string) => `/memberships/${id}`,
    purchase: '/memberships/purchase',
  },
  // Next.js route handlers in src/app/api (proxy the Appointment Service server-side)
  services: '/services',
  serviceOutlets: '/service-outlets',
  appointments: {
    upcoming: '/appointments/upcoming',
  },
  cart: {
    root: '/cart',
    confirm: '/cart/confirm',
    pending: '/cart/pending',
    items: '/cart/items',
    item: (itemId: string) => `/cart/items/${encodeURIComponent(itemId)}`,
  },
  timeSlots: '/time-slots',
  // Proxy the CMS API server-side
  contact: '/contact',
  careerApplication: '/careers/apply',
};
