import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  changePassword,
  getSession,
  login,
  logout,
  register,
  updateProfile,
  verifyRegistration,
} from '@/api/auth.api';
import { queryKeys } from '@/constants/query-keys';
import { UserSession } from '@/types/auth.types';

// The logged-in customer, or null
export function useSession() {
  return useQuery({
    queryKey: queryKeys.auth.user,
    queryFn: getSession,
    staleTime: 1000 * 60 * 5,
  });
}

function useSetSessionUser() {
  const queryClient = useQueryClient();
  return (user: UserSession | null) => {
    queryClient.setQueryData(queryKeys.auth.user, user);
    // The cart belongs to the booking customer, which may have changed (login, logout, new phone number)
    queryClient.removeQueries({ queryKey: queryKeys.cart });
    queryClient.removeQueries({ queryKey: queryKeys.pendingCarts });
    queryClient.removeQueries({ queryKey: queryKeys.upcomingAppointments });
  };
}

export function useLogin() {
  const setUser = useSetSessionUser();
  return useMutation({ mutationKey: queryKeys.auth.login, mutationFn: login, onSuccess: setUser });
}

// Step 1: send the signup OTP (also used to resend it)
export function useRegister() {
  return useMutation({ mutationKey: queryKeys.auth.signup, mutationFn: register });
}

// Step 2: validate the OTP and log the new member in
export function useVerifyRegistration() {
  const setUser = useSetSessionUser();
  return useMutation({ mutationFn: verifyRegistration, onSuccess: setUser });
}

export function useLogout() {
  const setUser = useSetSessionUser();
  return useMutation({ mutationKey: queryKeys.auth.logout, mutationFn: logout, onSettled: () => setUser(null) });
}

export function useUpdateProfile() {
  const setUser = useSetSessionUser();
  return useMutation({ mutationFn: updateProfile, onSuccess: setUser });
}

export function useChangePassword() {
  return useMutation({ mutationFn: changePassword });
}
