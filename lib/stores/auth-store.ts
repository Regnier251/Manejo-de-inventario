'use client';

import { create } from 'zustand';
import { apiFetch, ApiError } from '@/lib/api/client';

// Represents the minimal user info we share with the UI.
export interface AuthUser {
  id: string;
  email: string;
  createdAt: string;
}

// API contract returned by the auth endpoints.
export interface AuthResponse {
  token: string;
  expiresAt: string;
  user: AuthUser;
}

type PersistedAuth = {
  token: string;
  expiresAt: string;
  user: AuthUser;
};

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  expiresAt: string | null;
  isLoading: boolean;
  hasHydrated: boolean;
  error: string | null;
  hydrateFromServer: (payload: PersistedAuth | null) => void;
  initializeAuth: () => Promise<void>;
  signUp: (email: string, password: string) => Promise<AuthResponse>;
  signIn: (email: string, password: string) => Promise<AuthResponse>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const STORAGE_KEY = 'inventarios.auth';

function persistAuth(data: PersistedAuth) {
  if (typeof window === 'undefined') {
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadPersistedAuth() {
  if (typeof window === 'undefined') {
    return null;
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as PersistedAuth;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function clearPersistedAuth() {
  if (typeof window === 'undefined') {
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
}

// Zustand store that keeps the JWT and revalidates it on refresh.
const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  expiresAt: null,
  isLoading: false,
  hasHydrated: false,
  error: null,

  hydrateFromServer: (payload) => {
    set({
      user: payload?.user ?? null,
      token: payload?.token ?? null,
      expiresAt: payload?.expiresAt ?? null,
      isLoading: false,
      hasHydrated: true,
      error: null,
    });
  },

  initializeAuth: async () => {
    if (typeof window === 'undefined') {
      return;
    }

    if (get().hasHydrated) {
      return;
    }

    set({ isLoading: true, error: null });

    const cached = loadPersistedAuth();
    if (!cached?.token) {
      set({
        hasHydrated: true,
        isLoading: false,
        user: null,
        token: null,
        expiresAt: null,
      });
      return;
    }

    try {
      // Verify the token with the `/api/auth/me` endpoint.
      const profile = await apiFetch<AuthUser>('/api/auth/me', {
        method: 'GET',
        token: cached.token,
      });

      persistAuth({ ...cached, user: profile });
      set({
        user: profile,
        token: cached.token,
        expiresAt: cached.expiresAt,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });
    } catch (error) {
      console.error('Fallo al verificar el token almacenado', error);
      clearPersistedAuth();
      set({
        user: null,
        token: null,
        expiresAt: null,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });
    }
  },

  signUp: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiFetch<AuthResponse>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      persistAuth(response);
      set({
        user: response.user,
        token: response.token,
        expiresAt: response.expiresAt,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });

      return response;
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Error al registrar el usuario';

      set({ isLoading: false, error: message });
      throw error;
    }
  },

  signIn: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiFetch<AuthResponse>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      persistAuth(response);
      set({
        user: response.user,
        token: response.token,
        expiresAt: response.expiresAt,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });

      return response;
    } catch (error) {
      const message =
        error instanceof ApiError
          ? error.message
          : 'Error al iniciar sesión';

      set({ isLoading: false, error: message });
      throw error;
    }
  },

  signOut: async () => {
    clearPersistedAuth();
    set({
      user: null,
      token: null,
      expiresAt: null,
      isLoading: false,
      hasHydrated: true,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
