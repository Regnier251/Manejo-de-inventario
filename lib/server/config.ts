const DEFAULT_SECRET = 'development-secret-change-me';
const DEFAULT_TOKEN_MINUTES = 60;

export function getAuthSecret(): string {
  return process.env.AUTH_SECRET?.trim() || DEFAULT_SECRET;
}

export function getTokenExpirationMinutes(): number {
  const raw = process.env.AUTH_TOKEN_MINUTES;
  if (!raw) {
    return DEFAULT_TOKEN_MINUTES;
  }

  const minutes = Number(raw);
  return Number.isFinite(minutes) && minutes > 0 ? minutes : DEFAULT_TOKEN_MINUTES;
}
