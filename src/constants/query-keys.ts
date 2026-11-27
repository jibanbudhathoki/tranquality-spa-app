export const queryKeys = {
  auth: {
    login: ['auth', 'login'] as const,
    signup: ['auth', 'signup'] as const,
    logout: ['auth', 'logout'] as const,
    user: ['user'] as const,
  },
  bookings: {
    all: ['bookings'] as const,
    detail: (id: string | undefined) => ['booking', id] as const,
  },
  memberships: {
    all: ['memberships'] as const,
    detail: (id: string | undefined) => ['membership', id] as const,
  },
  cart: ['cart'] as const,
  pendingCarts: ['pending-carts'] as const,
  upcomingAppointments: ['upcoming-appointments'] as const,
  appointmentHistory: ['appointment-history'] as const,
  points: ['points'] as const,
  services: (branchId: string | undefined) => ['services', branchId ?? 'all'] as const,
  serviceOutlets: (serviceId: number | undefined) => ['service-outlets', serviceId] as const,
  timeSlots: (serviceId: number | undefined, outletId: string | undefined, date: string | undefined) =>
    ['time-slots', serviceId, outletId, date] as const,
};
