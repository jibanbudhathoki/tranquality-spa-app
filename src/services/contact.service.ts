import { contactSchema, ContactSchema } from '@/schemas/contact.schema';
import { getZodFieldErrors } from '@/schemas/utils.schema';
import { createSuccessResult, resolveWithDelay, ServiceResult, validateWithSchema } from './base.service';

class ContactService {
  validateContactPayload(payload: unknown): ContactSchema {
    return validateWithSchema<ContactSchema>(contactSchema, payload);
  }

  async submitContactMessage(payload: ContactSchema): Promise<ServiceResult<{ success: true }>> {
    void payload;
    return resolveWithDelay<ServiceResult<{ success: true }>>(createSuccessResult({ success: true as const }, 'Message sent'));
  }

  getContactFieldErrors(error: unknown) {
    if (error && typeof error === 'object' && 'issues' in error) {
      return getZodFieldErrors(error as any);
    }

    return { form: 'Please check the form fields.' };
  }
}

export const contactService = new ContactService();
export const validateContactPayload = contactService.validateContactPayload.bind(contactService);
export const submitContactMessage = contactService.submitContactMessage.bind(contactService);
export const getContactFieldErrors = contactService.getContactFieldErrors.bind(contactService);
