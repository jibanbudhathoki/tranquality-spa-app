import { giftCardSchema } from '@/schemas/gift-card.schema';
import { createGiftCardPayment } from '@/server/gift-cards';
import { errorResponse, parseBody } from '@/server/route-helpers';
import { requireSessionToken } from '@/server/session';

const LOGIN_MESSAGE = 'Please log in to buy a gift card.';

// Start a gift card purchase: check the details, then a Fonepay QR for its value
export async function POST(request: Request) {
  const { data, error } = await parseBody(request, giftCardSchema);
  if (error) return error;

  try {
    const token = await requireSessionToken(LOGIN_MESSAGE);
    return Response.json(await createGiftCardPayment(token, data));
  } catch (err) {
    return errorResponse(err, 'Could not start the payment. Please try again.');
  }
}
