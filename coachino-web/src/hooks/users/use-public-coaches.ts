'use client';

import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {getPublicCoaches, usersKeys} from '@/services/users';
import type {GetPublicCoachesParams} from '@/types/user.types';

export function usePublicCoaches(params?: GetPublicCoachesParams) {
    return useQuery({
        queryKey: usersKeys.publicCoachesList(params),
        queryFn: () => getPublicCoaches(params),
        placeholderData: keepPreviousData,
    });
}