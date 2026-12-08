import type { GetMyProgressLogsParams } from '@/types/progress-log.types';

export const progressLogsKeys = {
    all: ['progress-logs'] as const,
    clientReport: (clientId: string) =>
        [...progressLogsKeys.all, 'client', clientId] as const,
    myList: (params?: GetMyProgressLogsParams) =>
        [...progressLogsKeys.all, 'my', 'list', params ?? {}] as const,
    mySummary: () => [...progressLogsKeys.all, 'my', 'summary'] as const,
};