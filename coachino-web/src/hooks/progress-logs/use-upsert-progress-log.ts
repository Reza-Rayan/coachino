import { useMutation, useQueryClient } from '@tanstack/react-query';
import { upsertProgressLog } from '@/services/progress-logs.service';
import type { UpsertProgressLogDto } from '@/types/progress-log.types';
import { progressLogsKeys } from './progress-logs.keys';

export function useUpsertProgressLog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: UpsertProgressLogDto) => upsertProgressLog(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: progressLogsKeys.all });
        },
    });
}