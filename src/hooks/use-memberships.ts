import { useMutation, useQueryClient } from '@tanstack/react-query';
import { confirmMembershipPayment, createMembershipPayment } from '@/api/membership.api';
import { queryKeys } from '@/constants/query-keys';

// Step 1: get a Fonepay QR for a tier
export function useCreateMembershipPayment() {
  return useMutation({ mutationFn: createMembershipPayment });
}

// Step 2: the member says they've paid; the server checks the payment and activates the tier
export function useConfirmMembershipPayment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: confirmMembershipPayment,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.auth.user }),
  });
}
