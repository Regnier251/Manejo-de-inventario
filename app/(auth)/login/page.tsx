'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/lib/stores/auth-store';
import { LoginForm } from '@/components/LoginForm';

export default function LoginPage() {
  const { user, isLoading, hasHydrated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (hasHydrated && user) {
      router.replace('/');
    }
  }, [hasHydrated, user, router]);

  if (!hasHydrated || isLoading) {
    return (
      <div className="flex h-40 items-center justify-center text-lg">
        Verificando sesión...</div>
    );
  }

  return <LoginForm />;
}
