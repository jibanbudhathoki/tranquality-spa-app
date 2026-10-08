export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
    logout: '/auth/logout',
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
  insights: {
    list: '/insights',
    detail: (id: string) => `/insights/${id}`,
  },
};
