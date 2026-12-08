import type { GetProgramTemplatesParams } from '@/types/program.types';

export const programsKeys = {
    all: ['programs'] as const,
    clientPrograms: (clientId: string) =>
        [...programsKeys.all, 'client', clientId] as const,
    myPrograms: () => [...programsKeys.all, 'my'] as const,
    templates: (params?: GetProgramTemplatesParams) =>
        [...programsKeys.all, 'templates', params ?? {}] as const,
};