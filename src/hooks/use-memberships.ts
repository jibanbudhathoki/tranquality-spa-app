import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMemberships, getMembershipById, purchaseMembership } from '@/api/membership.api';
import { PurchaseMembershipPayload } from '@/types/membership.types';
import { queryKeys } from '@/constants/query-keys';

export function useMemberships() {
  return useQuery({
    queryKey: queryKeys.memberships.all,
    queryFn: getMemberships,
    staleTime: 1000 * 60 * 5,
  });
}

export function useMembershipDetail(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.memberships.detail(id),
    queryFn: () => (id ? getMembershipById(id) : Promise.reject(new Error('Membership id is required'))),
    enabled: Boolean(id),
  });
}

export function usePurchaseMembership() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: PurchaseMembershipPayload) => purchaseMembership(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.memberships.all });
    },
  });
}
