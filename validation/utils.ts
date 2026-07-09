import { ZodError } from 'zod';

export function getZodErrorMessage(error: ZodError) {
  return error.issues[0]?.message ?? 'Please check the form fields.';
}

export function getZodFieldErrors(error: ZodError) {
  return error.issues.reduce<Record<string, string>>((acc, issue) => {
    const path = issue.path.join('.') || 'form';
    acc[path] = issue.message;
    return acc;
  }, {});
}
