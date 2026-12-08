import {useMutation, useQueryClient} from '@tanstack/react-query';
import {updateProgram} from '@/services/programs.service';
import type {UpdateProgramDto} from '@/types/program.types';
import {programsKeys} from './programs.keys';

export function useUpdateProgram() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         id,
                         payload,
                     }: {
            id: string;
            payload: UpdateProgramDto;
        }) => updateProgram(id, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({queryKey: programsKeys.all});
        },
    });
}