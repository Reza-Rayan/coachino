'use client';

import { useQuery } from '@tanstack/react-query';
import { getMe, usersKeys } from '@/services/users';

export function useMe(enabled = true) {
    return useQuery({
        queryKey: usersKeys.me(),
        queryFn: getMe,
        enabled,
    });
}