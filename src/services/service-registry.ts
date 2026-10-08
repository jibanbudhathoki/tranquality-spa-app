import { authService } from './auth.service';
import { bookingService } from './booking.service';
import { careerService } from './career.service';
import { contactService } from './contact.service';
import { giftCardService } from './gift-card.service';
import { membershipService } from './membership.service';
import { paymentService } from './payment.service';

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
