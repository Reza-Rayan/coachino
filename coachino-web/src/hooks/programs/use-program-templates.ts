import {useQuery} from '@tanstack/react-query';
import {getProgramTemplates} from '@/services/programs.service';
import type {GetProgramTemplatesParams} from '@/types/program.types';
import {programsKeys} from './programs.keys';

export function useProgramTemplates(params?: GetProgramTemplatesParams) {
    return useQuery({
        queryKey: programsKeys.templates(params),
        queryFn: () => getProgramTemplates(params),
    });
}