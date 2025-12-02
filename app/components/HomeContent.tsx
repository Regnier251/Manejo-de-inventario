'use client';

import { useState } from 'react';
import { Header } from '@/components/navigation/Header';

export function HomeContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const stateConfig = {
    state: isMenuOpen,
    setState: () => setIsMenuOpen((prev) => !prev),
  };

  return (
    <div className="grid h-full w-full grid-rows-[auto_1fr] gap-6">
      <Header stateConfig={stateConfig} />

      <main className="grid grid-cols-1 gap-6 rounded-3xl border border-dashed border-gray-200 p-6 text-center text-sm text-gray-500 dark:border-gray-700">
        <span>Contenido del dashboard en construcción.</span>
      </main>
    </div>
  );
}
