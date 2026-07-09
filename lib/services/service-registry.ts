import { authService } from './auth.services';
import { bookingService } from './booking.services';
import { careerService } from './career.services';
import { contactService } from './contact.services';
import { giftCardService } from './gift-card.services';
import { membershipService } from './membership.services';
import { paymentService } from './payment.services';

export const serviceRegistry = {
  auth: authService,
  booking: bookingService,
  career: careerService,
  contact: contactService,
  giftCard: giftCardService,
  membership: membershipService,
  payment: paymentService,
};

export type ServiceRegistry = typeof serviceRegistry;
