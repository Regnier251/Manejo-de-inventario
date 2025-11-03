import type { ReactNode } from 'react';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-zinc-50 text-gray-900 antialiased dark:bg-black dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
