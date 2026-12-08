'use client';

import {useMutation, useQueryClient} from '@tanstack/react-query';
import {blockUser, unblockUser, usersKeys} from '@/services/users';

export function useToggleUserBlock() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({id, isBlocked}: { id: string; isBlocked: boolean }) =>
            isBlocked ? unblockUser(id) : blockUser(id),
        onSuccess: (updatedUser) => {
            queryClient.setQueryData(usersKeys.detail(updatedUser.id), updatedUser);
            queryClient.invalidateQueries({queryKey: usersKeys.lists()});
            queryClient.invalidateQueries({queryKey: usersKeys.publicCoaches()});
        },
    });
}