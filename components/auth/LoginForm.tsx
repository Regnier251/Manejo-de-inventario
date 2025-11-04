'use client';

import Link from 'next/link';
import { useState } from 'react';
import useAuthStore from '@/lib/stores/auth-store';

export function LoginForm() {
  const { signIn, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await signIn(email, password);
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="mb-4 text-2xl font-bold">Iniciar sesión</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded border p-2"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded border p-2"
          required
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded bg-blue-500 p-2 text-white disabled:opacity-50"
        >
          {isLoading ? 'Iniciando...' : 'Entrar'}
        </button>
      </form>
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          ¿Aún no tienes cuenta?
        </p>
        <Link
          href="/register"
          className="mt-2 inline-flex w-full items-center justify-center rounded border border-blue-500 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950"
        >
          Crear una cuenta
        </Link>
      </div>
    </div>
  );
}
