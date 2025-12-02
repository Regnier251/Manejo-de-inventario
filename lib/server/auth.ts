import { NextResponse } from 'next/server';
import { findUserByEmail, findUserById, normalizeEmail, createUser } from '@/lib/server/data-store';
import { createAccessToken, verifyAccessToken } from '@/lib/server/jwt';
import { hashPassword, verifyPassword } from '@/lib/server/password';
import type { AuthResponseBody, StoredUser } from '@/lib/server/types';

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): boolean {
  return typeof password === 'string' && password.length >= 6;
}

// Creates the API response shape after a successful auth flow.
export function buildAuthResponse(user: StoredUser): AuthResponseBody {
  const { token, expiresAt } = createAccessToken(user.id, user.email);

  return {
    token,
    expiresAt: expiresAt.toISOString(),
    user: {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt.toISOString(),
    },
  };
}

// Validates the payload, persists the user, and returns a signed token.
export function registerUser(email: string, password: string): AuthResponseBody | NextResponse {
  const normalized = normalizeEmail(email);
  if (!validateEmail(normalized)) {
    return NextResponse.json({ message: 'Correo inválido' }, { status: 400 });
  }

  if (!validatePassword(password)) {
    return NextResponse.json(
      { message: 'La contraseña debe tener al menos 6 caracteres' },
      { status: 400 },
    );
  }

  if (findUserByEmail(normalized)) {
    return NextResponse.json({ message: 'El correo ya está registrado' }, { status: 409 });
  }

  const user = createUser(normalized, hashPassword(password));
  return buildAuthResponse(user);
}

// Checks credentials against the stored hash and issues a token.
export function authenticateUser(email: string, password: string): AuthResponseBody | NextResponse {
  const normalized = normalizeEmail(email);
  const user = findUserByEmail(normalized);

  if (!user || !verifyPassword(user.passwordHash, password)) {
    return NextResponse.json({ message: 'Credenciales inválidas' }, { status: 401 });
  }

  return buildAuthResponse(user);
}

// Reads the Authorization header, verifies the JWT, and returns the user.
export function requireUserFromRequest(request: Request): StoredUser | NextResponse {
  const authHeader = request.headers.get('authorization') ?? '';
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  if (!match) {
    return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
  }

  try {
    const payload = verifyAccessToken(match[1]);
    const user = findUserById(payload.sub);
    if (!user) {
      return NextResponse.json({ message: 'No autorizado' }, { status: 401 });
    }
    return user;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Token inválido';
    return NextResponse.json({ message }, { status: 401 });
  }
}
