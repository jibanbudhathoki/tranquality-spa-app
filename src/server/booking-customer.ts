import 'server-only';

import { appointmentServiceFetch } from './appointment-service';
import { getCustomerProfile } from './customer';
import { ApiError } from './http';
import { clearBookingCustomerId, getBookingCustomerId, getSessionToken, setBookingCustomerId } from './session';

// GET /GetCustomerForWebSite?id=<mobile> -> { id: "TSLPA1587", name, mobile }; 400 "Invalid Customer" if none
interface BookingCustomerResponse {
  id: string;
  name?: string;
  mobile?: string;
}

export const NOT_LINKED_MESSAGE =
  "We couldn't find your phone number in our booking system. Please contact the spa so we can link your account.";

// The Appointment Service customer id for a phone number, or null when it has no such customer.
export async function lookupBookingCustomerId(phone: string): Promise<string | null> {
  try {
    const customer = await appointmentServiceFetch<BookingCustomerResponse>(
      `/GetCustomerForWebSite?id=${encodeURIComponent(phone)}`,
      { cache: 'no-store' },
    );
    return customer.id || null;
  } catch (error) {
    if (error instanceof ApiError && error.status === 400) return null;
    throw error;
  }
}

// Look up the customer id for this session's phone number and store it in the signed cookie.
// Call after login/registration and after every profile update (the phone may have changed).
export async function linkBookingCustomer(sessionToken: string, phone: string): Promise<string | null> {
  await clearBookingCustomerId();
  const customerId = phone ? await lookupBookingCustomerId(phone) : null;
  if (customerId) await setBookingCustomerId(customerId, sessionToken);
  return customerId;
}

// Same as linkBookingCustomer, but never fails the surrounding request (login, profile update).
export async function tryLinkBookingCustomer(sessionToken: string, phone: string) {
  try {
    await linkBookingCustomer(sessionToken, phone);
  } catch (error) {
    console.error('Failed to link booking customer', error);
  }
}

// Customer id for booking calls: from the signed cookie, or looked up again if missing/invalid.
// Throws 401 when logged out and 409 when the phone number isn't in the booking system.
export async function requireBookingCustomerId(): Promise<string> {
  const sessionToken = await getSessionToken();
  if (!sessionToken) throw new ApiError('Please log in to book.', 401);

  const stored = await getBookingCustomerId(sessionToken);
  if (stored) return stored;

  const profile = await getCustomerProfile(sessionToken);
  const customerId = await linkBookingCustomer(sessionToken, profile.phone);
  if (!customerId) throw new ApiError(NOT_LINKED_MESSAGE, 409);
  return customerId;
}
