import { useQuery } from '@tanstack/react-query';
import { getCoachClientDetails } from '@/services/coaching.service';
import { coachingKeys } from './coaching.keys';

export function useCoachClientDetails(relationshipId: string | null) {
    return useQuery({
        queryKey: coachingKeys.clientDetail(relationshipId ?? ''),
        queryFn: () => getCoachClientDetails(relationshipId!),
        enabled: Boolean(relationshipId),
    });
}