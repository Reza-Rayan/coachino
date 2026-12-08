import {useMutation, useQueryClient} from '@tanstack/react-query';
import {assignProgramTemplate} from '@/services/programs.service';
import type {AssignProgramTemplateDto} from '@/types/program.types';
import {programsKeys} from './programs.keys';

export function useAssignProgramTemplate() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         templateId,
                         payload,
                     }: {
            templateId: string;
            payload: AssignProgramTemplateDto;
        }) => assignProgramTemplate(templateId, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({
                queryKey: programsKeys.clientPrograms(variables.payload.clientId),
            });
        },
    });
}