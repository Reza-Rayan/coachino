'use client';

import {type ReactNode, useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import {Loader2} from 'lucide-react';
import {useAuthStore} from '@/stores/auth.store';

type UserRole = 'COACH' | 'CLIENT' | 'ADMIN';

interface RoleAuthGuardProps {
    children: ReactNode;
    allowedRole: UserRole;
    loginRedirectPath: string;
    unauthorizedRedirectPath: string;
}

export function RoleAuthGuard({
                                  children,
                                  allowedRole,
                                  loginRedirectPath,
                                  unauthorizedRedirectPath,
                              }: RoleAuthGuardProps) {
    const router = useRouter();
    const user = useAuthStore((s) => s.user);
    const accessToken = useAuthStore((s) => s.accessToken);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        if (useAuthStore.persist.hasHydrated()) {
            setHydrated(true);
            return;
        }
        const unsub = useAuthStore.persist.onFinishHydration(() => {
            setHydrated(true);
        });
        return unsub;
    }, []);

    useEffect(() => {
        if (!hydrated) return;

        if (!accessToken || !user) {
            router.replace(loginRedirectPath);
            return;
        }

        if (user.role !== allowedRole) {
            router.replace(unauthorizedRedirectPath);
        }
    }, [
        hydrated,
        accessToken,
        user,
        allowedRole,
        loginRedirectPath,
        unauthorizedRedirectPath,
        router,
    ]);

    if (!hydrated || !accessToken || !user || user.role !== allowedRole) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
                <div
                    className="flex size-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                    <Loader2 className="size-5 animate-spin"/>
                </div>
                <p className="text-xs font-bold text-muted-foreground">
                    در حال بررسی سطح دسترسی...
                </p>
            </div>
        );
    }

    return <>{children}</>;
}

export function CoachAuthGuard({children}: { children: ReactNode }) {
    return (
        <RoleAuthGuard
            allowedRole="COACH"
            loginRedirectPath="/login?role=COACH"
            unauthorizedRedirectPath="/dashboard"
        >
            {children}
        </RoleAuthGuard>
    );
}

export function ClientAuthGuard({children}: { children: ReactNode }) {
    return (
        <RoleAuthGuard
            allowedRole="CLIENT"
            loginRedirectPath="/login?role=CLIENT"
            unauthorizedRedirectPath="/coach"
        >
            {children}
        </RoleAuthGuard>
    );
}