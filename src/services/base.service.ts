import { ZodSchema, ZodError } from 'zod';
import { getZodErrorMessage } from '@/schemas/utils.schema';

export interface ServiceErrorEnvelope {
  message: string;
  issues?: ZodError['issues'];
}

export interface ServiceResult<TData> {
  success: boolean;
  data?: TData;
  error?: ServiceErrorEnvelope;
  message?: string;
}

export class ServiceValidationError extends Error {
  readonly issues: ZodError['issues'];

  constructor(message: string, issues: ZodError['issues'] = []) {
    super(message);
    this.name = 'ServiceValidationError';
    this.issues = issues;
  }
}

export function createSuccessResult<TData>(data: TData, message?: string): ServiceResult<TData> {
  return {
    success: true,
    data,
    message,
  };
}

export function createFailureResult<TData = never>(message: string, issues?: ZodError['issues']): ServiceResult<TData> {
  return {
    success: false,
    error: {
      message,
      issues,
    },
    message,
  };
}

export function validateWithSchema<TOutput = unknown>(schema: ZodSchema, payload: unknown): TOutput {
  const result = schema.safeParse(payload);

  if (!result.success) {
    throw new ServiceValidationError(getZodErrorMessage(result.error), result.error.issues);
  }

  return result.data as TOutput;
}

export async function resolveWithDelay<T>(value: T, delayMs = 900): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), delayMs);
  });
}
