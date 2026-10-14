import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { getServiceOutlets } from '@/server/outlets';

const querySchema = z.object({ serviceId: z.coerce.number().int().positive() });

export async function GET(request: NextRequest) {
  const query = querySchema.safeParse(Object.fromEntries(request.nextUrl.searchParams));
  if (!query.success) {
    return Response.json({ message: 'serviceId is required' }, { status: 400 });
  }

  try {
    return Response.json(await getServiceOutlets(query.data.serviceId));
  } catch (error) {
    console.error('Failed to load service outlets', error);
    return Response.json({ message: 'Could not load branches for this service' }, { status: 502 });
  }
}
