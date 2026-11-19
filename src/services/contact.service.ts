import { contactSchema, ContactSchema } from '@/schemas/contact.schema';
import { getZodFieldErrors } from '@/schemas/utils.schema';
import { getApiErrorMessage } from '@/api/client';
import { sendContactMessage } from '@/api/forms.api';
import { createSuccessResult, ServiceResult, validateWithSchema } from './base.service';

class ContactService {
  validateContactPayload(payload: unknown): ContactSchema {
    return validateWithSchema<ContactSchema>(contactSchema, payload);
  }

  // Sends the message to the CMS (POST /contacts). Throws an Error with a user-facing message on failure.
  async submitContactMessage(payload: ContactSchema): Promise<ServiceResult<{ success: true }>> {
    try {
      await sendContactMessage(payload);
    } catch (error) {
      throw new Error(getApiErrorMessage(error, 'Could not send your message. Please try again.'));
    }
    return createSuccessResult({ success: true as const }, 'Message sent');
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
