import { contactSchema } from '@/schemas/contact.schema';
import { sendContactMessage } from '@/server/cms-forms';
import { errorResponse, parseBody } from '@/server/route-helpers';

export async function POST(request: Request) {
  const { data, error } = await parseBody(request, contactSchema);
  if (error) return error;

  try {
    await sendContactMessage(data);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not send your message. Please try again.');
  }
}
