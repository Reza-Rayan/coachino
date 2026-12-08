import {useMutation, useQueryClient} from '@tanstack/react-query';
import {createProgram} from '@/services/programs.service';
import type {CreateProgramDto} from '@/types/program.types';
import {programsKeys} from './programs.keys';

export function useCreateProgram() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateProgramDto) => createProgram(payload),
        onSuccess: (_data, variables) => {
            if (variables.clientId) {
                void queryClient.invalidateQueries({
                    queryKey: programsKeys.clientPrograms(variables.clientId),
                });
            }
            void queryClient.invalidateQueries({
                queryKey: [...programsKeys.all, 'templates'],
            });
        },
    });
}