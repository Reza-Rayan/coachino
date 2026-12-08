import type { UserRole } from '@/types/user.types';

export function getDefaultDashboardPath(role?: UserRole | null): string {
    if (role === 'COACH' || role === 'ADMIN') {
        return '/coach/dashboard';
    }
    return '/dashboard';
}

export function resolvePostLoginRedirect(
    redirectTarget: string | null,
    role?: UserRole | null,
): string {
    const defaultPath = getDefaultDashboardPath(role);

    if (!redirectTarget || !redirectTarget.startsWith('/') || redirectTarget.startsWith('//')) {
        return defaultPath;
    }

    // Prevent redirect loop if CLIENT tries to access /coach/* or vice versa
    if (role === 'CLIENT' && redirectTarget.startsWith('/coach')) {
        return defaultPath;
    }

    if (role === 'COACH' && redirectTarget === '/dashboard') {
        return defaultPath;
    }

    return redirectTarget;
}