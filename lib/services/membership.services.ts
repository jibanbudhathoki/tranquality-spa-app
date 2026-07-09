import { membershipPaymentSchema, MembershipPaymentSchema } from '@/validation/membership';
import { createSuccessResult, resolveWithDelay, ServiceResult, validateWithSchema } from './base.services';

class MembershipService {
  validateMembershipPaymentPayload(payload: unknown): MembershipPaymentSchema {
    return validateWithSchema<MembershipPaymentSchema>(membershipPaymentSchema, payload);
  }

  async submitMembershipPayment(payload: MembershipPaymentSchema): Promise<ServiceResult<{ success: true }>> {
    void payload;
    return resolveWithDelay<ServiceResult<{ success: true }>>(createSuccessResult({ success: true as const }, 'Payment received'));
  }
}

export const membershipService = new MembershipService();
export const validateMembershipPaymentPayload = membershipService.validateMembershipPaymentPayload.bind(membershipService);
export const submitMembershipPayment = membershipService.submitMembershipPayment.bind(membershipService);
