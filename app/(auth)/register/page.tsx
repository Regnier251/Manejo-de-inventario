'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RegisterForm } from '@/components/auth/RegisterForm';
import useAuthStore from '@/lib/stores/auth-store';

export default function RegisterPage() {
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
        Preparando el registro...
      </div>
    );
  }

  return <RegisterForm />;
}
