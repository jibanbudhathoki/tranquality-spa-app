import { bookingSchema, BookingSchema } from '@/schemas/booking.schema';
import { validateWithSchema } from './base.service';

class BookingService {
  validateBookingPayload(payload: unknown): BookingSchema {
    return validateWithSchema<BookingSchema>(bookingSchema, payload);
  }
}

export const bookingService = new BookingService();
export const validateBookingPayload = bookingService.validateBookingPayload.bind(bookingService);
