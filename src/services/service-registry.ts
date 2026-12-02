import { bookingService } from './booking.service';
import { careerService } from './career.service';
import { contactService } from './contact.service';
import { giftCardService } from './gift-card.service';
import { paymentService } from './payment.service';

export const serviceRegistry = {
  booking: bookingService,
  career: careerService,
  contact: contactService,
  giftCard: giftCardService,
  payment: paymentService,
};

export type ServiceRegistry = typeof serviceRegistry;
