import { careerApplicationSchema } from '@/schemas/career.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { sendCareerApplication } from '@/server/cms-forms';
import { errorResponse } from '@/server/route-helpers';

// Multipart body (it carries the résumé file); field names match careerApplicationSchema
export async function POST(request: Request) {
  const form = await request.formData().catch(() => undefined);
  if (!form) return Response.json({ message: 'Invalid application.' }, { status: 400 });

  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' && value !== '' ? value : undefined;
  };
  const resume = form.get('resumeFile');

  const result = careerApplicationSchema.safeParse({
    careerId: text('careerId'),
    applicantName: text('applicantName') ?? '',
    applicantEmail: text('applicantEmail') ?? '',
    applicantPhone: text('applicantPhone') ?? '',
    applicantMessage: text('applicantMessage') ?? '',
    resumeFile: resume instanceof File && resume.size > 0 ? resume : undefined,
  });
  if (!result.success) {
    return Response.json({ message: getZodErrorMessage(result.error) }, { status: 400 });
  }

  try {
    await sendCareerApplication(result.data);
    return Response.json({ ok: true });
  } catch (err) {
    return errorResponse(err, 'Could not send your application. Please try again.');
  }
}
