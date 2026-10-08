import { loginSchema, signupSchema, LoginSchema, SignupSchema } from '@/schemas/auth.schema';
import { createSuccessResult, resolveWithDelay, ServiceResult, validateWithSchema } from './base.service';

export interface AuthSubmissionResult {
  token: string;
  user: {
    fullName: string;
    email: string;
    phone: string;
    membershipType: string;
  };
}

class AuthService {
  validateLoginPayload(payload: unknown): LoginSchema {
    return validateWithSchema<LoginSchema>(loginSchema, payload);
  }

  validateSignupPayload(payload: unknown): SignupSchema {
    return validateWithSchema<SignupSchema>(signupSchema, payload);
  }

  async submitLogin(payload: LoginSchema): Promise<ServiceResult<AuthSubmissionResult>> {
    const result = {
      token: 'spa-session-token',
      user: {
        fullName: payload.password.trim(),
        email: `${payload.password.trim().toLowerCase().replace(/\s+/g, '')}@gmail.com`,
        phone: payload.phone.trim(),
        membershipType: 'Tranquility Elite VIP',
      },
    };

    return resolveWithDelay<ServiceResult<AuthSubmissionResult>>(createSuccessResult(result, 'Login successful'));
  }

  async submitSignup(payload: SignupSchema): Promise<ServiceResult<AuthSubmissionResult>> {
    const result = {
      token: 'spa-session-token',
      user: {
        fullName: payload.password.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        membershipType: 'None',
      },
    };

    return resolveWithDelay<ServiceResult<AuthSubmissionResult>>(createSuccessResult(result, 'Account created'));
  }
}

export const authService = new AuthService();

export const validateLoginPayload = authService.validateLoginPayload.bind(authService);
export const validateSignupPayload = authService.validateSignupPayload.bind(authService);
export const submitLogin = authService.submitLogin.bind(authService);
export const submitSignup = authService.submitSignup.bind(authService);
