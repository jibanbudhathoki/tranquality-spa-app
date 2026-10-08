import { careerApplicationSchema, CareerApplicationSchema } from '@/schemas/career.schema';
import { createSuccessResult, resolveWithDelay, ServiceResult, validateWithSchema } from './base.service';

class CareerService {
  validateCareerApplicationPayload(payload: unknown): CareerApplicationSchema {
    return validateWithSchema<CareerApplicationSchema>(careerApplicationSchema, payload);
  }

  async submitCareerApplication(payload: CareerApplicationSchema): Promise<ServiceResult<{ success: true }>> {
    void payload;
    return resolveWithDelay<ServiceResult<{ success: true }>>(createSuccessResult({ success: true as const }, 'Application received'));
  }
}

export const careerService = new CareerService();
export const validateCareerApplicationPayload = careerService.validateCareerApplicationPayload.bind(careerService);
export const submitCareerApplication = careerService.submitCareerApplication.bind(careerService);
