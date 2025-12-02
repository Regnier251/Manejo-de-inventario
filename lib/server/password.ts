import { pbkdf2Sync, randomBytes, timingSafeEqual } from 'node:crypto';

const SALT_SIZE = 16;
const KEY_SIZE = 32;
const ITERATIONS = 100_000;
const DIGEST = 'sha256';

// PBKDF2 hash to avoid storing plain passwords while we remain in-memory.
export function hashPassword(password: string): string {
  const salt = randomBytes(SALT_SIZE);
  const key = pbkdf2Sync(password, salt, ITERATIONS, KEY_SIZE, DIGEST);
  return Buffer.concat([salt, key]).toString('base64');
}

export function verifyPassword(storedHash: string, password: string): boolean {
  try {
    const payload = Buffer.from(storedHash, 'base64');
    if (payload.length !== SALT_SIZE + KEY_SIZE) {
      return false;
    }

    const salt = payload.subarray(0, SALT_SIZE);
    const storedKey = payload.subarray(SALT_SIZE);
    const providedKey = pbkdf2Sync(password, salt, ITERATIONS, KEY_SIZE, DIGEST);

    return timingSafeEqual(storedKey, providedKey);
  } catch {
    return false;
  }
}
