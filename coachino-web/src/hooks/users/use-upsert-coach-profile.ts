'use client';

import {useMutation, useQueryClient} from '@tanstack/react-query';
import {upsertCoachProfile, usersKeys} from '@/services/users';
import type {UpsertCoachProfileDto} from '@/types/user.types';

export function useUpsertCoachProfile() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpsertCoachProfileDto) => upsertCoachProfile(payload),
        onSuccess: (updatedUser) => {
            queryClient.setQueryData(usersKeys.me(), updatedUser);
            queryClient.invalidateQueries({queryKey: usersKeys.publicCoaches()});
        },
    });
}