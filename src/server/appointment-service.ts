import 'server-only';

import { createApiClient } from './http';

// Appointment Service: outlets, services, time slots, appointments, cart
export const appointmentServiceFetch = createApiClient({
  name: 'Appointment Service',
  baseUrlEnv: 'APPOINTMENT_API_URL',
  apiKeyEnv: 'APPOINTMENT_API_KEY',
  apiKeyHeader: 'ApiKey',
});
