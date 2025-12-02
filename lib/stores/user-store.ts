'use client';
// React Query mutation hook for user registration
import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import useAuthStore, { type AuthResponse } from '@/lib/stores/auth-store';

export type RegisterUserInput = {
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  type_user: string;
};

export function useRegisterUser(
  options?: UseMutationOptions<AuthResponse, Error, RegisterUserInput>,
): UseMutationResult<AuthResponse, Error, RegisterUserInput> {
  const signUp = useAuthStore((state) => state.signUp);
  const clearError = useAuthStore((state) => state.clearError);

  return useMutation<AuthResponse, Error, RegisterUserInput>({
    mutationKey: ['register-user'],
    mutationFn: async ({ email, password }) => {
      clearError();
      const result = await signUp(email, password);
      return result;
    },
    ...options,
  });
}
