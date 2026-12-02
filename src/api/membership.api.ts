import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { MembershipPayment, MembershipUpgradeResult } from '@/types/membership.types';

export const createMembershipPayment = async (tierId: string): Promise<MembershipPayment> => {
  const response = await api.post<MembershipPayment>(ENDPOINTS.membershipPayment, { tierId });
  return response.data;
};

export const confirmMembershipPayment = async (): Promise<MembershipUpgradeResult> => {
  const response = await api.post<MembershipUpgradeResult>(ENDPOINTS.membershipPaymentConfirm);
  return response.data;
};
