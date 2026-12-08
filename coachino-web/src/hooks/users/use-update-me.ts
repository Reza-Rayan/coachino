'use client';

import {useMutation, useQueryClient} from '@tanstack/react-query';
import {updateMe, usersKeys} from '@/services/users';
import type {UpdateProfileDto} from '@/types/user.types';

export function useUpdateMe() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpdateProfileDto) => updateMe(payload),
        onSuccess: (updatedUser) => {
            queryClient.setQueryData(usersKeys.me(), updatedUser);
            queryClient.invalidateQueries({queryKey: usersKeys.publicCoaches()});
        },
    });
}