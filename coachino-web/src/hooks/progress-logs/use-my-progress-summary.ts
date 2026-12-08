import {useQuery} from '@tanstack/react-query';
import {getMyProgressSummary} from '@/services/progress-logs.service';
import {progressLogsKeys} from './progress-logs.keys';

export function useMyProgressSummary() {
    return useQuery({
        queryKey: progressLogsKeys.mySummary(),
        queryFn: getMyProgressSummary,
    });
}