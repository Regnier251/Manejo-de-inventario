'use client';

import type { UseMutationOptions, UseMutationResult } from '@tanstack/react-query';
import { useMutation } from '@tanstack/react-query';
import useAuthStore, { type AuthSignUpResult } from '@/lib/stores/auth-store';
import { insertUser } from '@/lib/supabase/users';

export type RegisterUserInput = {
  email: string;
  password: string;
  typeUser?: string;
};

export function useRegisterUser(
  options?: UseMutationOptions<AuthSignUpResult, Error, RegisterUserInput>,
): UseMutationResult<AuthSignUpResult, Error, RegisterUserInput> {
  const signUp = useAuthStore((state) => state.signUp);
  const clearError = useAuthStore((state) => state.clearError);

  return useMutation<AuthSignUpResult, Error, RegisterUserInput>({
    mutationKey: ['register-user'],
    mutationFn: async ({ email, password, typeUser = 'admin' }) => {
      clearError();

      const result = await signUp(email, password);
      const userId = result.data.user?.id;

      if (!userId) {
        throw new Error(
          'El usuario se registró, pero no se recibió el identificador. Revisa tu correo para confirmar.',
        );
      }

      await insertUser({
        idauth: userId,
        registration_date: new Date().toISOString(),
        type_user: typeUser,
      });

      return result;
    },
    ...options,
  });
}
