export const ENDPOINTS = {
  auth: {
    session: '/auth/session',
    login: '/auth/login',
    register: '/auth/register',
    verifyRegistration: '/auth/register/verify',
    logout: '/auth/logout',
    profile: '/auth/profile',
    changePassword: '/auth/change-password',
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
    history: '/appointments/history',
  },
  cart: {
    root: '/cart',
    confirm: '/cart/confirm',
    pending: '/cart/pending',
    items: '/cart/items',
    item: (itemId: string) => `/cart/items/${encodeURIComponent(itemId)}`,
  },
  timeSlots: '/time-slots',
  points: '/points',
  // Proxy the CMS API server-side
  contact: '/contact',
  careerApplication: '/careers/apply',
};
