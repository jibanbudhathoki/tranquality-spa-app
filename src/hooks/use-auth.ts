import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login, signup, logout } from "@/api/auth.api";
import { LoginPayload, SignupPayload } from "@/types/auth.types";
import { queryKeys } from "@/constants/query-keys";

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: queryKeys.auth.login,
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (data) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", data.token);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.user });
    },
  });
}

export function useSignup() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: queryKeys.auth.signup,
    mutationFn: (payload: SignupPayload) => signup(payload),
    onSuccess: (data) => {
      if (typeof window !== "undefined") {
        localStorage.setItem("accessToken", data.token);
      }
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.user });
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: queryKeys.auth.logout,
    mutationFn: () => logout(),
    onSuccess: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
      }
      queryClient.clear();
    },
  });
}
