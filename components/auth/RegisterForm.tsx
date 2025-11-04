'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useRegisterUser } from '@/lib/stores/user-store';

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegisterUser({
    onSuccess: () => {
      router.push('/login?registered=1');
    },
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [typeUser, setTypeUser] = useState('admin');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (password !== confirmPassword) {
      setFormError('Las contraseñas no coinciden.');
      return;
    }

    try {
      await registerMutation.mutateAsync({ email, password, typeUser });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <h2 className="mb-4 text-2xl font-bold">Crear cuenta</h2>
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
          minLength={6}
        />
        <input
          type="password"
          placeholder="Confirmar contraseña"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          className="w-full rounded border p-2"
          required
          minLength={6}
        />

        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Tipo de usuario
          <select
            value={typeUser}
            onChange={(event) => setTypeUser(event.target.value)}
            className="mt-1 w-full rounded border p-2"
          >
            <option value="admin">Administrador</option>
            <option value="standard">Estándar</option>
          </select>
        </label>

        {formError && <p className="text-sm text-red-500">{formError}</p>}
        {registerMutation.error && (
          <p className="text-sm text-red-500">{registerMutation.error.message}</p>
        )}

        <button
          type="submit"
          disabled={registerMutation.isPending}
          className="w-full rounded bg-green-600 p-2 text-white transition disabled:opacity-50"
        >
          {registerMutation.isPending ? "Registrando..." : "Registrarme"}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          ¿Ya tienes una cuenta?
        </p>
        <Link
          href="/login"
          className="mt-2 inline-flex w-full items-center justify-center rounded border border-blue-500 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950"
        >
          Ir al inicio de sesión
        </Link>
      </div>
    </div>
  );
}
