import { confirmGiftCardPayment } from '@/server/gift-cards';
import { errorResponse } from '@/server/route-helpers';
import { requireSessionToken } from '@/server/session';

const LOGIN_MESSAGE = 'Please log in to buy a gift card.';

// "Confirm payment" button: check the QR payment and, if paid, create the gift card in IMS
export async function POST() {
  try {
    return Response.json(await confirmGiftCardPayment(await requireSessionToken(LOGIN_MESSAGE)));
  } catch (err) {
    return errorResponse(err, 'Could not create your gift card. Please contact us.');
  }
}
