import { createHmac, timingSafeEqual } from 'node:crypto';
import { getAuthSecret, getTokenExpirationMinutes } from '@/lib/server/config';
import type { AuthTokenPayload } from '@/lib/server/types';

const HEADER = {
  alg: 'HS256',
  typ: 'JWT',
};

// Minimal helpers to encode/decode without pulling extra dependencies.
function base64UrlEncode(buffer: Buffer): string {
  return buffer
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64UrlDecode(input: string): Buffer {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  return Buffer.from(normalized + padding, 'base64');
}

function sign(payload: Record<string, unknown>, secret: string): string {
  const encodedHeader = base64UrlEncode(Buffer.from(JSON.stringify(HEADER)));
  const encodedPayload = base64UrlEncode(Buffer.from(JSON.stringify(payload)));
  const content = `${encodedHeader}.${encodedPayload}`;

  const signature = createHmac('sha256', secret).update(content).digest();
  const encodedSignature = base64UrlEncode(signature);

  return `${content}.${encodedSignature}`;
}

function verify(token: string, secret: string): AuthTokenPayload {
  const segments = token.split('.');
  if (segments.length !== 3) {
    throw new Error('Token inválido');
  }

  const [encodedHeader, encodedPayload, encodedSignature] = segments;

  const expected = createHmac('sha256', secret)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest();
  const provided = base64UrlDecode(encodedSignature);

  if (expected.length !== provided.length || !timingSafeEqual(expected, provided)) {
    throw new Error('Firma inválida');
  }

  const header = JSON.parse(base64UrlDecode(encodedHeader).toString()) as typeof HEADER;
  if (header.alg !== HEADER.alg || header.typ !== HEADER.typ) {
    throw new Error('Encabezado inválido');
  }

  const payload = JSON.parse(base64UrlDecode(encodedPayload).toString()) as AuthTokenPayload;

  if (typeof payload.exp !== 'number' || Date.now() >= payload.exp * 1000) {
    throw new Error('Token expirado');
  }

  if (typeof payload.sub !== 'string' || typeof payload.email !== 'string') {
    throw new Error('Payload inválido');
  }

  return payload;
}

export function createAccessToken(userId: string, email: string): {
  token: string;
  expiresAt: Date;
  payload: AuthTokenPayload;
} {
  // HS256 token with configurable expiration; good enough for local dev.
  const secret = getAuthSecret();
  const expiresInMinutes = getTokenExpirationMinutes();
  const now = Math.floor(Date.now() / 1000);
  const exp = now + expiresInMinutes * 60;

  const payload: AuthTokenPayload = {
    sub: userId,
    email,
    iat: now,
    exp,
  };

  const token = sign(payload, secret);
  return {
    token,
    expiresAt: new Date(exp * 1000),
    payload,
  };
}

export function verifyAccessToken(token: string): AuthTokenPayload {
  const secret = getAuthSecret();
  return verify(token, secret);
}
