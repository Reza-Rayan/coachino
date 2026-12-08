'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { User, UserRole } from '@/types/user.types';

export type { UserRole };

function normalizeUserPayload(raw: unknown): User | null {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;

    if (typeof obj.id === 'string' && typeof obj.role === 'string') {
        return obj as unknown as User;
    }

    if (obj.data && typeof obj.data === 'object') {
        return normalizeUserPayload(obj.data);
    }

    if (obj.user && typeof obj.user === 'object') {
        return normalizeUserPayload(obj.user);
    }

    return null;
}

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    _hasHydrated: boolean;
    setHasHydrated: (state: boolean) => void;
    setAuth: (payload: {
        user: User | unknown;
        accessToken: string;
        refreshToken?: string | null;
    }) => void;
    setUser: (user: User | unknown) => void;
    setTokens: (accessToken: string, refreshToken?: string | null) => void;
    clearAuth: () => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            _hasHydrated: false,

            setHasHydrated: (state) => set({ _hasHydrated: state }),

            setAuth: ({ user, accessToken, refreshToken = null }) => {
                const cleanUser = normalizeUserPayload(user);
                set({
                    user: cleanUser,
                    accessToken,
                    refreshToken,
                    isAuthenticated: Boolean(accessToken && cleanUser),
                });
            },

            setUser: (user) =>
                set((state) => {
                    const cleanUser = normalizeUserPayload(user);
                    if (!cleanUser) {
                        return state;
                    }
                    return {
                        user: cleanUser,
                        isAuthenticated: Boolean(state.accessToken),
                    };
                }),

            setTokens: (accessToken, refreshToken) =>
                set((state) => ({
                    accessToken,
                    refreshToken:
                        refreshToken !== undefined ? refreshToken : state.refreshToken,
                    isAuthenticated: Boolean(accessToken && state.user),
                })),

            clearAuth: () =>
                set({
                    user: null,
                    accessToken: null,
                    refreshToken: null,
                    isAuthenticated: false,
                }),

            logout: () =>
                set({
                    user: null,
                    accessToken: null,
                    refreshToken: null,
                    isAuthenticated: false,
                }),
        }),
        {
            name: 'coachino-auth',
            storage: createJSONStorage(() => localStorage),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
            partialize: (state) => {
                const cleanUser = normalizeUserPayload(state.user);
                return {
                    user: cleanUser,
                    accessToken: state.accessToken,
                    refreshToken: state.refreshToken,
                    isAuthenticated: Boolean(state.accessToken && cleanUser),
                };
            },
            merge: (persistedState, currentState) => {
                const persisted = (persistedState as Partial<AuthState>) ?? {};
                const cleanUser = normalizeUserPayload(persisted.user);
                const token = persisted.accessToken ?? null;

                return {
                    ...currentState,
                    ...persisted,
                    user: cleanUser,
                    accessToken: token,
                    refreshToken: persisted.refreshToken ?? null,
                    isAuthenticated: Boolean(token && cleanUser),
                };
            },
        },
    ),
);