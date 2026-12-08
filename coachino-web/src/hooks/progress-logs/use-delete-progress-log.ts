import {useMutation, useQueryClient} from '@tanstack/react-query';
import {deleteProgressLog} from '@/services/progress-logs.service';
import {progressLogsKeys} from './progress-logs.keys';

export function useDeleteProgressLog() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteProgressLog(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({queryKey: progressLogsKeys.all});
        },
    });
}