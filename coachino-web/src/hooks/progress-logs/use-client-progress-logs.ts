import { useQuery } from '@tanstack/react-query';
import { getClientProgressLogs } from '@/services/progress-logs.service';
import { progressLogsKeys } from './progress-logs.keys';

export function useClientProgressLogs(clientId: string | null) {
    return useQuery({
        queryKey: progressLogsKeys.clientReport(clientId ?? ''),
        queryFn: () => getClientProgressLogs(clientId!),
        enabled: Boolean(clientId),
    });
}