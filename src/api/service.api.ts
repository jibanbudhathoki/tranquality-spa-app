import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { Service } from '@/types/service.types';

export const getServices = async (branchId?: string): Promise<Service[]> => {
  const response = await api.get<Service[]>(ENDPOINTS.services, { params: { branchId } });
  return response.data;
};
