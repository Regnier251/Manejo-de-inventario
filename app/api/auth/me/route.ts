import { NextResponse } from 'next/server';
import { requireUserFromRequest } from '@/lib/server/auth';

// Returns the current user profile when the JWT is valid.
export async function GET(request: Request) {
  const result = requireUserFromRequest(request);
  if (result instanceof NextResponse) {
    return result;
  }

  return NextResponse.json({
    id: result.id,
    email: result.email,
    createdAt: result.createdAt.toISOString(),
  });
}
