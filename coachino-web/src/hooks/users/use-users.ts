'use client';

import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {getUsers, usersKeys} from '@/services/users';
import type {GetUsersParams} from '@/types/user.types';

export function useUsers(params?: GetUsersParams) {
    return useQuery({
        queryKey: usersKeys.list(params),
        queryFn: () => getUsers(params),
        placeholderData: keepPreviousData,
    });
}