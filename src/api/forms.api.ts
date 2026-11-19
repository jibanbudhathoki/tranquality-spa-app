import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { CareerApplicationSchema } from '@/schemas/career.schema';
import { ContactSchema } from '@/schemas/contact.schema';

export const sendContactMessage = async (payload: ContactSchema): Promise<void> => {
  await api.post(ENDPOINTS.contact, payload);
};

export const sendCareerApplication = async (payload: CareerApplicationSchema): Promise<void> => {
  const form = new FormData();
  for (const [key, value] of Object.entries(payload)) {
    if (value !== undefined && value !== '') form.append(key, value instanceof File ? value : String(value));
  }
  // The client's default JSON Content-Type would make axios turn the FormData into JSON and drop the file.
  // With multipart/form-data axios sends the FormData as-is and lets the browser add the boundary.
  await api.post(ENDPOINTS.careerApplication, form, { headers: { 'Content-Type': 'multipart/form-data' } });
};
