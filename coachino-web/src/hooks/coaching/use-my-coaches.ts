import { useQuery } from '@tanstack/react-query';
import { getMyCoaches } from '@/services/coaching.service';
import {coachingKeys} from "@/hooks/coaching/coaching.keys";

export function useMyCoaches() {
    return useQuery({
        queryKey: coachingKeys.myCoaches(),
        queryFn: getMyCoaches,
    });
}

