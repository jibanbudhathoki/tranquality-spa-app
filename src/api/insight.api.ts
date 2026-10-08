import api from './client';
import { ENDPOINTS } from '@/constants/endpoint';
import { InsightDetail } from '@/types/insight.types';
import { InsightItem } from '@/types/insight.types';

export const getInsights = async (): Promise<InsightItem[]> => {
  const response = await api.get<InsightItem[]>(ENDPOINTS.insights.list);
  return response.data;
};

export const getInsightById = async (id: string): Promise<InsightDetail> => {
  const response = await api.get<InsightDetail>(ENDPOINTS.insights.detail(id));
  return response.data;
};
