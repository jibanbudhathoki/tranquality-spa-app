import { z } from 'zod';

// The CMS accepts PDF, DOC or DOCX résumés
export const RESUME_EXTENSIONS = ['.pdf', '.doc', '.docx'] as const;
export const RESUME_MAX_BYTES = 10 * 1024 * 1024;

const resumeFileSchema = z
  .instanceof(File, { error: 'Please attach your CV / résumé.' })
  .refine((file) => RESUME_EXTENSIONS.some((ext) => file.name.toLowerCase().endsWith(ext)), 'Resume must be a PDF, DOC or DOCX file.')
  .refine((file) => file.size <= RESUME_MAX_BYTES, 'Resume must be 10MB or smaller.');

// Every field is required
export const careerApplicationSchema = z.object({
  careerId: z.coerce.number({ error: 'This job could not be found. Please reload the page.' }).int().positive(),
  applicantName: z.string().trim().min(1, 'Please enter your full name.'),
  applicantEmail: z.string().trim().email('Please enter a valid email address.'),
  applicantPhone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  applicantMessage: z.string().trim().min(1, 'Please add a brief cover note.'),
  resumeFile: resumeFileSchema,
});

export type CareerApplicationSchema = z.infer<typeof careerApplicationSchema>;
