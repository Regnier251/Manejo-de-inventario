'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Card from './sidebar/ProfileCard';
import Switch from './sidebar/ToggleSwitch';
import MenuHamburgerCheck from './sidebar/MenuHamburgerCheck';

export default function SideNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: 'Inicio', href: '/', icon: '🏠' },
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Kardex', href: '/kardex', icon: '📇' },
    { name: 'Reportes', href: '/report', icon: '📈' },
    { name: 'Configuración', href: '/settings', icon: '⚙️' },
  ];

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <aside className="flex h-full flex-col bg-gray-50 dark:bg-gray-800">
      <div className="flex items-center justify-between px-4 py-4 md:px-3 md:py-4">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/inventarioslogo.png"
            alt="Logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            Inventario
          </h1>
        </div>
        <div className="md:hidden">
          <MenuHamburgerCheck
            checked={isMenuOpen}
            onToggle={setIsMenuOpen}
            ariaLabel={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          />
        </div>
      </div>

      <div
        className={`${isMenuOpen ? 'flex' : 'hidden'} flex-1 flex-col px-4 pb-4 md:flex md:px-3 md:pb-6`}
      >
        <nav className="flex flex-col space-y-2" aria-label="Navegación principal">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all
                  ${isActive
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                  }
                `}
              >
                <span className="text-lg">{link.icon}</span>
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-gray-200 pt-6 text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400 md:mt-auto">
          <div>
            <Switch />
          </div>
          <div className="mt-4">
            <Card />
          </div>
        </div>
      </div>
    </aside>
  );
}
