import 'server-only';

import { CareerApplicationSchema } from '@/schemas/career.schema';
import { ContactSchema } from '@/schemas/contact.schema';
import { cmsFetch } from './cms-service';

// POST /contacts (form): first_name, last_name, phone_number, email_address, message
export async function sendContactMessage(payload: ContactSchema) {
  await cmsFetch('/contacts', {
    method: 'POST',
    form: {
      first_name: payload.firstName,
      last_name: payload.lastName,
      phone_number: payload.phoneNumber,
      email_address: payload.email,
      message: payload.message,
    },
  });
}

// POST /applications (multipart): name, email, phone_number, note, career_id, resume (PDF/DOC/DOCX)
export async function sendCareerApplication(payload: CareerApplicationSchema) {
  await cmsFetch('/applications', {
    method: 'POST',
    form: {
      name: payload.applicantName,
      email: payload.applicantEmail,
      phone_number: payload.applicantPhone,
      note: payload.applicantMessage,
      career_id: payload.careerId.toString(),
      resume: payload.resumeFile,
    },
  });
}
