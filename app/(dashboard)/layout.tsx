'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SideNav from '@/components/navigation/SideNav';
import useAuthStore from '@/lib/stores/auth-store';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { user, isLoading, hasHydrated, initializeAuth } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!hasHydrated) {
      void initializeAuth();
    }
  }, [hasHydrated, initializeAuth]);

  useEffect(() => {
    if (hasHydrated && !user) {
      router.replace('/login');
    }
  }, [hasHydrated, user, router]);

  if (!hasHydrated || isLoading) {
    return (
      <div className="flex h-screen items-center justify-center text-lg">
        Preparando tu panel...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none border-b border-gray-200 md:w-64 md:border-b-0 md:border-r dark:border-gray-800">
        <SideNav />
      </div>
      <div className="grow overflow-y-auto p-6 md:p-12">{children}</div>
    </div>
  );
}
