'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import useAuthStore from '@/lib/stores/auth-store';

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
    <div className="">
        {children}
    </div>
  );
}
