import { z } from 'zod';

export const careerApplicationSchema = z.object({
  applicantName: z.string().trim().min(1, 'Please enter your full name.'),
  applicantEmail: z.string().trim().email('Please enter a valid email address.'),
  applicantPhone: z.string().trim().min(8, 'Please enter a valid phone number.'),
  applicantMessage: z.string().trim().optional(),
  resumeFile: z.instanceof(File).optional(),
});

export type CareerApplicationSchema = z.infer<typeof careerApplicationSchema>;
