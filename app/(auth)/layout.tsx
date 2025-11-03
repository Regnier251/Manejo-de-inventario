'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import useAuthStore from '../components/store/AuthStore';

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { hasHydrated, initializeAuth } = useAuthStore();

  useEffect(() => {
    if (!hasHydrated) {
      void initializeAuth();
    }
  }, [hasHydrated, initializeAuth]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 dark:bg-black">
      <div className="w-full max-w-3xl rounded-lg bg-white p-8 shadow-lg dark:bg-zinc-900">
        {children}
      </div>
    </div>
  );
}
