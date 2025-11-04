'use client';

import { create } from 'zustand';
import type { Session, Subscription, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase/client';

export type AuthSignUpResult = Awaited<ReturnType<typeof supabase.auth.signUp>>;
export type AuthSignInResult = Awaited<
  ReturnType<typeof supabase.auth.signInWithPassword>
>;
export type AuthOAuthResult = Awaited<
  ReturnType<typeof supabase.auth.signInWithOAuth>
>;

interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  hasHydrated: boolean;
  error: string | null;
  hydrateFromServer: (session: Session | null) => void;
  initializeAuth: (sessionFromServer?: Session | null) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    userMetadata?: Record<string, unknown>
  ) => Promise<AuthSignUpResult>;
  signIn: (email: string, password: string) => Promise<AuthSignInResult>;
  signOut: () => Promise<void>;
  signInWithProvider: (
    provider: 'google' | 'github' | 'facebook',
  ) => Promise<AuthOAuthResult>;
  clearError: () => void;
}

let authSubscription: Subscription | null = null;

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  session: null,
  isLoading: false,
  hasHydrated: false,
  error: null,

  hydrateFromServer: (session) => {
    set({
      session: session ?? null,
      user: session?.user ?? null,
      isLoading: false,
      hasHydrated: true,
      error: null,
    });
  },

  initializeAuth: async (sessionFromServer) => {
    const { hasHydrated } = get();

    if (sessionFromServer !== undefined) {
      set({
        session: sessionFromServer ?? null,
        user: sessionFromServer?.user ?? null,
        hasHydrated: true,
        isLoading: false,
        error: null,
      });
    } else if (!hasHydrated) {
      set({ isLoading: true, error: null });
    }

    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;

      const activeSession = data.session ?? get().session ?? null;
      set({
        session: activeSession,
        user: activeSession?.user ?? null,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });

      if (!authSubscription) {
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, newSession) => {
          set({
            session: newSession ?? null,
            user: newSession?.user ?? null,
            isLoading: false,
            hasHydrated: true,
            error: null,
          });
        });

        authSubscription = subscription;
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error retrieving session',
        isLoading: false,
        hasHydrated: true,
      });
    }
  },

  signUp: async (email, password, userMetadata = {}) => {
    set({ isLoading: true, error: null });
    try {
      const result = await supabase.auth.signUp({
        email,
        password,
        options: { data: userMetadata },
      });

      if (result.error) {
        throw result.error;
      }

      set({
        user: result.data.user ?? null,
        session: result.data.session ?? null,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });

      return result;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error signing up',
        isLoading: false,
      });
      throw error;
    }
  },

  signIn: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const result = await supabase.auth.signInWithPassword({ email, password });

      if (result.error) {
        throw result.error;
      }

      set({
        user: result.data.user ?? null,
        session: result.data.session ?? null,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });

      return result;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error signing in',
        isLoading: false,
      });
      throw error;
    }
  },

  signOut: async () => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      set({
        user: null,
        session: null,
        isLoading: false,
        hasHydrated: true,
        error: null,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error signing out',
        isLoading: false,
      });
      throw error;
    }
  },

  signInWithProvider: async (provider) => {
    set({ isLoading: true, error: null });
    try {
      const redirectTo =
        typeof window !== 'undefined'
          ? `${window.location.origin}/auth/callback`
          : undefined;

      const result = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
        },
      });

      if (result.error) {
        throw result.error;
      }

      set({ isLoading: false });
      return result;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error with provider login',
        isLoading: false,
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
