import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { SpaMembership, PurchaseMembershipPayload } from '@/types/membership.types';

export const getMemberships = async (): Promise<SpaMembership[]> => {
  const response = await api.get<SpaMembership[]>(ENDPOINTS.memberships.list);
  return response.data;
};

export const getMembershipById = async (id: string): Promise<SpaMembership> => {
  const response = await api.get<SpaMembership>(ENDPOINTS.memberships.detail(id));
  return response.data;
};



export const purchaseMembership = async (payload: PurchaseMembershipPayload): Promise<{ success: boolean }> => {
  const response = await api.post(ENDPOINTS.memberships.purchase, payload);
  return response.data;
};
