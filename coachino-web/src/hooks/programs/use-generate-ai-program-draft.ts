import {useMutation} from '@tanstack/react-query';
import {generateAiProgramDraft} from '@/services/programs.service';
import type {GenerateAiProgramDraftDto} from '@/types/program.types';

export function useGenerateAiProgramDraft() {
    return useMutation({
        mutationFn: (payload: GenerateAiProgramDraftDto) =>
            generateAiProgramDraft(payload),
    });
}