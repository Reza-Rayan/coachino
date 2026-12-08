import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {getMyProgressLogs} from '@/services/progress-logs.service';
import type {GetMyProgressLogsParams} from '@/types/progress-log.types';
import {progressLogsKeys} from './progress-logs.keys';

export function useMyProgressLogs(params?: GetMyProgressLogsParams) {
    return useQuery({
        queryKey: progressLogsKeys.myList(params),
        queryFn: () => getMyProgressLogs(params),
        placeholderData: keepPreviousData,
    });
}