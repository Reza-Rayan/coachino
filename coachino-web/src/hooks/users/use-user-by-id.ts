'use client';

import {useQuery} from '@tanstack/react-query';
import {getUserById, usersKeys} from '@/services/users';

export function useUserById(id: string) {
    return useQuery({
        queryKey: usersKeys.detail(id),
        queryFn: () => getUserById(id),
        enabled: Boolean(id),
    });
}