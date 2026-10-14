import 'server-only';

import { z } from 'zod';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { ApiError } from './http';

// Parse a JSON request body with a zod schema; returns the data or a 400 Response.
export async function parseBody<T extends z.ZodType>(request: Request, schema: T) {
  const body = await request.json().catch(() => undefined);
  const result = schema.safeParse(body);
  if (!result.success) {
    return { error: Response.json({ message: getZodErrorMessage(result.error) }, { status: 400 }) };
  }
  return { data: result.data as z.infer<T> };
}

// Pass provider validation errors (422/401) through with their message; hide anything else.
export function errorResponse(error: unknown, fallbackMessage: string) {
  if (error instanceof ApiError && error.status && error.status < 500) {
    const first = error.errors && Object.values(error.errors)[0];
    const firstFieldError = Array.isArray(first) ? first[0] : first;
    return Response.json(
      { message: firstFieldError ?? error.message, errors: error.errors },
      { status: error.status },
    );
  }
  console.error(fallbackMessage, error);
  return Response.json({ message: fallbackMessage }, { status: 502 });
}
