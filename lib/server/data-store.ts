import { randomUUID } from 'node:crypto';
import type { CompanyRecord, StoredUser } from '@/lib/server/types';

// In-memory maps emulate persistence while we build the real database layer.
const usersById = new Map<string, StoredUser>();
const usersByEmail = new Map<string, string>();
const companiesByAdmin = new Map<string, CompanyRecord>();

let companySequence = 0;

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function findUserByEmail(email: string): StoredUser | null {
  const normalized = normalizeEmail(email);
  const userId = usersByEmail.get(normalized);
  if (!userId) {
    return null;
  }
  return usersById.get(userId) ?? null;
}

export function findUserById(id: string): StoredUser | null {
  return usersById.get(id) ?? null;
}

export function createUser(email: string, passwordHash: string): StoredUser {
  const normalized = normalizeEmail(email);
  if (usersByEmail.has(normalized)) {
    throw new Error('El correo ya está registrado');
  }

  const user: StoredUser = {
    id: randomUUID(),
    email: normalized,
    passwordHash,
    createdAt: new Date(),
  };

  usersById.set(user.id, user);
  usersByEmail.set(normalized, user.id);

  return user;
}

export function getCompanyByAdminId(adminId: string): CompanyRecord | null {
  return companiesByAdmin.get(adminId) ?? null;
}

export function upsertCompany(adminId: string, input: { name: string; simbolMoney: string }): CompanyRecord {
  const existing = companiesByAdmin.get(adminId);
  if (existing) {
    const updated: CompanyRecord = {
      ...existing,
      name: input.name,
      simbolMoney: input.simbolMoney,
    };
    companiesByAdmin.set(adminId, updated);
    return updated;
  }

  const created: CompanyRecord = {
    id: ++companySequence,
    name: input.name,
    simbolMoney: input.simbolMoney,
    userAdminId: adminId,
  };

  companiesByAdmin.set(adminId, created);
  return created;
}
