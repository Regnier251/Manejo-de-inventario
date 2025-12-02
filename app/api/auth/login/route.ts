import { NextResponse } from 'next/server';
import { authenticateUser, validateEmail, validatePassword } from '@/lib/server/auth';

// Handles credential sign-in and returns the JWT payload.
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  const email = typeof (body as Record<string, unknown>).email === 'string'
    ? (body as Record<string, unknown>).email
    : '';
  const password = typeof (body as Record<string, unknown>).password === 'string'
    ? (body as Record<string, unknown>).password
    : '';

  if (!validateEmail(email) || !validatePassword(password)) {
    return NextResponse.json(
      { message: 'Correo o contraseña inválidos' },
      { status: 400 },
    );
  }

  const result = authenticateUser(email, password);
  if (result instanceof NextResponse) {
    return result;
  }

  return NextResponse.json(result, { status: 200 });
}
