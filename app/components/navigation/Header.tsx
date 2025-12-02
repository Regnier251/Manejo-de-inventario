'use client';

import { HiArrowRightOnRectangle } from 'react-icons/hi2';
import { FaCrown } from 'react-icons/fa6';
import Image from 'next/image';
import useAuthStore from '@/lib/stores/auth-store';

interface HeaderProps {
  stateConfig: {
    state: boolean;
    setState: () => void;
  };
}

export function Header({ stateConfig }: HeaderProps) {
  const { user, signOut } = useAuthStore();

  const handleMenuToggle = () => {
    stateConfig.setState();
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error al cerrar sesión', error);
    } finally {
      if (stateConfig.state) {
        stateConfig.setState();
      }
    }
  };

  return (
    <header className="relative flex w-full items-center justify-end">
      <button
        type="button"
        onClick={handleMenuToggle}
        aria-haspopup="menu"
        aria-expanded={stateConfig.state}
        className="relative z-10 mr-6 mt-4 flex w-52 items-center justify-center gap-4 rounded-full border border-transparent px-4 py-2 transition-colors hover:border-gray-200 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <span className="relative flex h-10 w-10 min-h-10 min-w-10 items-center justify-center  rounded-full bg-linear-to-br from-orange-400 to-orange-600">
          <Image
            src="/assets/inventarioslogo.png"
            alt="Avatar de usuario"
            width={40}
            height={40}
            className="h-full w-full object-cover"
            priority
          />

          <span className="absolute -right-3 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-orange-500/90 via-orange-400 to-yellow-400 text-white shadow-lg">
            <FaCrown className="text-sm drop-shadow" />
          </span>
        </span>

        <span className="flex w-full max-w-[140px] items-center font-medium text-gray-900">
          <span className="truncate">{user?.email ?? 'Usuario'}</span>
        </span>
      </button>

      {stateConfig.state && (
        <div
          role="menu"
          aria-label="Opciones de usuario"
          className="absolute right-6 top-[72px] z-20 w-48 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl ring-1 ring-black/5"
        >
          <button
            type="button"
            onClick={handleSignOut}
            role="menuitem"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <HiArrowRightOnRectangle className="text-lg" />
            Cerrar sesión
          </button>
        </div>
      )}
    </header>
  );
}
