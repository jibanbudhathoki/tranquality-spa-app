import { bookingSchema, BookingSchema } from '@/validation/booking';
import { validateWithSchema } from './base.services';

class BookingService {
  validateBookingPayload(payload: unknown): BookingSchema {
    return validateWithSchema<BookingSchema>(bookingSchema, payload);
  }
}

export const bookingService = new BookingService();
export const validateBookingPayload = bookingService.validateBookingPayload.bind(bookingService);
