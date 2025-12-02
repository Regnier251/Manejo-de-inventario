import { NextResponse } from 'next/server';
import { getCompanyByAdminId, upsertCompany } from '@/lib/server/data-store';
import { requireUserFromRequest } from '@/lib/server/auth';

// Fetches the company profile tied to the authenticated user.
export async function GET(request: Request) {
  const result = requireUserFromRequest(request);
  if (result instanceof NextResponse) {
    return result;
  }

  const company = getCompanyByAdminId(result.id);
  if (!company) {
    return NextResponse.json({ message: 'Sin empresa asociada' }, { status: 404 });
  }

  return NextResponse.json(company);
}

// Updates or creates the company profile for the authenticated user.
export async function PUT(request: Request) {
  const result = requireUserFromRequest(request);
  if (result instanceof NextResponse) {
    return result;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Cuerpo JSON inválido' }, { status: 400 });
  }

  const { name, simbolMoney } = body as Record<string, unknown>;

  if (typeof name !== 'string' || name.trim().length === 0) {
    return NextResponse.json({ message: 'El nombre es obligatorio' }, { status: 400 });
  }

  if (typeof simbolMoney !== 'string' || simbolMoney.trim().length === 0) {
    return NextResponse.json({ message: 'El símbolo monetario es obligatorio' }, { status: 400 });
  }

  const updated = upsertCompany(result.id, {
    name: name.trim(),
    simbolMoney: simbolMoney.trim(),
  });

  return NextResponse.json(updated);
}
