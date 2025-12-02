export interface StoredUser {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface CompanyRecord {
  id: number;
  name: string;
  simbolMoney: string;
  userAdminId: string;
}

export interface AuthTokenPayload {
  sub: string;
  email: string;
  iat: number;
  exp: number;
}

export interface AuthResponseBody {
  token: string;
  expiresAt: string;
  user: {
    id: string;
    email: string;
    createdAt: string;
  };
}
