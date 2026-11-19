import { careerApplicationSchema, CareerApplicationSchema } from '@/schemas/career.schema';
import { getApiErrorMessage } from '@/api/client';
import { sendCareerApplication } from '@/api/forms.api';
import { createSuccessResult, ServiceResult, validateWithSchema } from './base.service';

class CareerService {
  validateCareerApplicationPayload(payload: unknown): CareerApplicationSchema {
    return validateWithSchema<CareerApplicationSchema>(careerApplicationSchema, payload);
  }

  // Sends the application and résumé to the CMS (POST /applications). Throws an Error with a user-facing message on failure.
  async submitCareerApplication(payload: CareerApplicationSchema): Promise<ServiceResult<{ success: true }>> {
    try {
      await sendCareerApplication(payload);
    } catch (error) {
      throw new Error(getApiErrorMessage(error, 'Could not send your application. Please try again.'));
    }
    return createSuccessResult({ success: true as const }, 'Application received');
  }
}

export const careerService = new CareerService();
export const validateCareerApplicationPayload = careerService.validateCareerApplicationPayload.bind(careerService);
export const submitCareerApplication = careerService.submitCareerApplication.bind(careerService);
