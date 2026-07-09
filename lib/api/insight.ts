import api from './axios';
import { ENDPOINTS } from '@/constants/endpoint';
import { InsightItem, InsightDetail } from '@/lib/insight-data';

export const getInsights = async (): Promise<InsightItem[]> => {
  const response = await api.get<InsightItem[]>(ENDPOINTS.insights.list);
  return response.data;
};

export const getInsightById = async (id: string): Promise<InsightDetail> => {
  const response = await api.get<InsightDetail>(ENDPOINTS.insights.detail(id));
  return response.data;
};
