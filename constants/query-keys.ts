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
  insights: {
    all: ['insights'] as const,
    detail: (id: string | undefined) => ['insight', id] as const,
  },
};
