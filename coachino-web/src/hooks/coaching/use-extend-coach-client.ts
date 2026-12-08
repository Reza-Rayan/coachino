import {useMutation, useQueryClient} from '@tanstack/react-query';
import {extendCoachClient} from '@/services/coaching.service';
import type {ExtendCoachClientDto} from '@/types/coaching.types';
import {coachingKeys} from './coaching.keys';

export function useExtendCoachClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         relationshipId,
                         payload,
                     }: {
            relationshipId: string;
            payload: ExtendCoachClientDto;
        }) => extendCoachClient(relationshipId, payload),
        onSuccess: (_data, variables) => {
            void queryClient.invalidateQueries({queryKey: coachingKeys.clients()});
            void queryClient.invalidateQueries({
                queryKey: coachingKeys.clientDetail(variables.relationshipId),
            });
        },
    });
}