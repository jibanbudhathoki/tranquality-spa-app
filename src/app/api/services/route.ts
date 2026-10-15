import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { getServices } from '@/server/services';

const querySchema = z.object({ branchId: z.string().min(1).optional() });

export async function GET(request: NextRequest) {
  const query = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!query.success) {
    return Response.json({ message: 'branchId must be an outlet id' }, { status: 400 });
  }
  return Response.json(await getServices(query.data.branchId));
}
