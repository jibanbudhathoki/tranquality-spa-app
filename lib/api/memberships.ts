import api from './axios';
import { ENDPOINTS } from '@/constants/endpoint';
import { SpaMembership } from '@/lib/spa-data';

export const getMemberships = async (): Promise<SpaMembership[]> => {
  const response = await api.get<SpaMembership[]>(ENDPOINTS.memberships.list);
  return response.data;
};

export const getMembershipById = async (id: string): Promise<SpaMembership> => {
  const response = await api.get<SpaMembership>(ENDPOINTS.memberships.detail(id));
  return response.data;
};

export interface PurchaseMembershipPayload {
  membershipId: string;
  userId: string;
  paymentMethod: string;
  billingDetails?: {
    fullName: string;
    email: string;
    phone: string;
  };
}

export const purchaseMembership = async (payload: PurchaseMembershipPayload): Promise<{ success: boolean }> => {
  const response = await api.post(ENDPOINTS.memberships.purchase, payload);
  return response.data;
};
