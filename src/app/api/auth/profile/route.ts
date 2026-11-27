import { getSessionToken } from '@/server/session';

// The IMS member API has no profile update endpoint yet, so profile edits can't be saved online.
export async function PUT() {
  const token = await getSessionToken();
  if (!token) return Response.json({ message: 'Please log in.' }, { status: 401 });

  return Response.json(
    { message: 'Profile changes are not available online yet. Please contact the spa to update your details.' },
    { status: 501 },
  );
}
