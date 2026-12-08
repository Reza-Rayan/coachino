'use client';

import { useQuery } from '@tanstack/react-query';
import { getPublicCoachBySlug, usersKeys } from '@/services/users';

export function usePublicCoachBySlug(slug: string) {
    return useQuery({
        queryKey: usersKeys.publicCoachDetail(slug),
        queryFn: () => getPublicCoachBySlug(slug),
        enabled: Boolean(slug),
    });
}