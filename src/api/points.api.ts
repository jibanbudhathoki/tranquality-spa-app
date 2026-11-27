import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { MemberPoints } from '@/types/points.types';

export const getPoints = async (): Promise<MemberPoints> => {
  const response = await api.get<MemberPoints>(ENDPOINTS.points);
  return response.data;
};
