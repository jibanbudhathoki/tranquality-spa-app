import { paymentSchema, PaymentSchema } from '@/schemas/payment.schema';
import { createSuccessResult, resolveWithDelay, ServiceResult, validateWithSchema } from './base.service';

export type PaymentPayload = PaymentSchema;

class PaymentService {
  validatePaymentPayload(payload: unknown): PaymentPayload {
    return validateWithSchema<PaymentPayload>(paymentSchema, payload);
  }

  async submitPaymentProof(payload: PaymentPayload): Promise<ServiceResult<{ success: true }>> {
    // TODO: Replace this stub with a real API request once the payments backend is available.
    // Example:
    // const formData = new FormData();
    // formData.append('fullName', payload.fullName);
    // formData.append('phone', payload.phone);
    // formData.append('email', payload.email);
    // formData.append('receipt', payload.selectedFile);
    // if (payload.additionalNotes) formData.append('additionalNotes', payload.additionalNotes);
    // return api.post(ENDPOINTS.payments.uploadReceipt, formData, {
    //   headers: { 'Content-Type': 'multipart/form-data' },
    // });

    void payload;
    return resolveWithDelay<ServiceResult<{ success: true }>>(createSuccessResult({ success: true as const }, 'Receipt uploaded'));
  }
}

export const paymentService = new PaymentService();
export const validatePaymentPayload = paymentService.validatePaymentPayload.bind(paymentService);
export const submitPaymentProof = paymentService.submitPaymentProof.bind(paymentService);
