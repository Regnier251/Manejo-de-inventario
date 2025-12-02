'use client';

import Image from 'next/image';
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

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [type_user, setType_User] = useState('customer');
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    if (password !== confirmPassword) {
      setFormError('Las contraseñas no coinciden.');
      return;
    }

    try {
      await registerMutation.mutateAsync({
        email,
        password,
        name,
        phone,
        address,
        type_user,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="relative grid h-screen grid-cols-1 items-center justify-items-center bg-cover bg-[#262626] text-center md:grid-cols-[1fr_2fr]">
      <div className="absolute left-4 top-4 z-20 flex items-center gap-3 font-bold text-white">
        <Image
          src="/assets/inventarioslogo.png"
          alt="Logo Inventarios"
          width={50}
          height={50}
          className="w-12"
          priority
        />
        <span className="text-lg uppercase tracking-wide">Inventarios</span>
      </div>

      <div className="hidden h-full w-full items-center justify-center bg-[#fc6b32] md:flex">
        <Image
          src="/assets/forklift.png"
          alt="Ilustración de inventario"
          width={480}
          height={480}
          className="w-4/5 max-w-lg"
        />
      </div>

      <div className="group relative flex h-full w-full flex-col items-center justify-between gap-8 overflow-hidden bg-white p-6 text-gray-900 shadow-[8px_5px_18px_3px_rgba(0,0,0,0.35)] md:col-start-2 md:p-10">
        <span className="absolute right-4 top-4 text-sm font-medium text-[#8d8d8d]">
          ¿Necesitas ayuda?
        </span>

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(252,107,50,0.18),transparent_60%),radial-gradient(circle_at_bottom,rgba(38,38,38,0.12),transparent_55%)] transition-[transform] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:[transform:rotate(37deg)_rotateX(5deg)_rotateY(12deg)_rotate(3deg)_skew(2deg)_skewY(1deg)_scaleX(1.2)_scaleY(1.2)]" />

        <div className="relative z-10 flex w-full flex-col items-center gap-6 pt-20 md:w-full lg:w-3/4">
          {/* <div className="flex w-full justify-center">
            <Image
              src="/assets/forklift.svg"
              alt="Gráfico de logística"
              width={320}
              height={320}
              className="w-2/5 min-w-[120px] animate-float"
              priority
            />
          </div> */}

          <span className="text-4xl font-bold text-[#262626]">Crear cuenta</span>

          <p className="text-xl font-bold text-[#fc6c32]">
            Completa tu perfil para empezar a gestionar
          </p>

          <form
            onSubmit={handleSubmit}
            className="w-full space-y-4 text-left"
          >
            <div className="grid gap-3 md:grid-cols-2">
              <input
                type="text"
                placeholder="Nombre completo"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
                required
              />
              <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
                required
              />
              
              <input
                type="tel"
                placeholder="Teléfono"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
                required
              />
              <input
                type="text"
                placeholder="Dirección"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
                required
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
                required
                minLength={6}
              />
              <input
                type="password"
                placeholder="Confirmar contraseña"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
                required
                minLength={6}
              />
            </div>

            <label className="block text-sm font-medium text-gray-700">
              Tipo de usuario
              <select
                value={type_user}
                onChange={(event) => setType_User(event.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-[#fc6b32]"
              >
                <option value="customer">Cliente</option>
                <option value="admin">Administrador</option>
                <option value="standard">Estándar</option>
              </select>
            </label>

            {formError && (
              <p className="text-sm font-medium text-[#fc7575]">{formError}</p>
            )}
            {registerMutation.error && (
              <p className="text-sm font-medium text-[#fc7575]">
                {registerMutation.error.message}
              </p>
            )}

            <div className="mt-4 flex justify-center">
              <button
                type="submit"
                disabled={registerMutation.isPending}
                className="w-full rounded-lg bg-[#fc6b32] px-4 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#e55f2c] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {registerMutation.isPending ? 'Registrando…' : 'Registrarme'}
              </button>
            </div>
          </form>

          <div className="w-full text-center">
            <p className="text-sm text-gray-500">¿Ya tienes una cuenta?</p>
            <Link
              href="/login"
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-[#fc6b32] px-4 py-2 text-sm font-semibold text-[#fc6b32] transition hover:bg-[#fff1ec]"
            >
              Ir al inicio de sesión
            </Link>
          </div>
        </div>

        <span className="relative z-10 self-start text-sm text-[#727272]">
          Versión 0.1.0
        </span>
      </div>
    </div>
  );
}
