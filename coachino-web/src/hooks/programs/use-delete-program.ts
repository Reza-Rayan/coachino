import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProgram } from '@/services/programs.service';
import { programsKeys } from './programs.keys';

export function useDeleteProgram() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteProgram(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: programsKeys.all });
        },
    });
}