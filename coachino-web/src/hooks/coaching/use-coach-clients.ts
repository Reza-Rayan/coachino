import {keepPreviousData, useQuery} from '@tanstack/react-query';
import {getCoachClients} from '@/services/coaching.service';
import type {GetCoachClientsParams} from '@/types/coaching.types';
import {coachingKeys} from './coaching.keys';

export function useCoachClients(params?: GetCoachClientsParams) {
    return useQuery({
        queryKey: coachingKeys.clientsList(params),
        queryFn: () => getCoachClients(params),
        placeholderData: keepPreviousData,
    });
}