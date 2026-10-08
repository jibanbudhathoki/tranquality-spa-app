import { useQuery } from '@tanstack/react-query';
import { getInsights, getInsightById } from '@/api/insight.api';
import { queryKeys } from '@/constants/query-keys';

export function useInsights() {
  return useQuery({
    queryKey: queryKeys.insights.all,
    queryFn: getInsights,
    staleTime: 1000 * 60 * 5,
  });
}

export function useInsightDetail(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.insights.detail(id),
    queryFn: () => (id ? getInsightById(id) : Promise.reject(new Error('Insight id is required'))),
    enabled: Boolean(id),
  });
}
