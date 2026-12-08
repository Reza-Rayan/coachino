import {useMutation, useQueryClient} from '@tanstack/react-query';
import {removeCoachClient} from '@/services/coaching.service';
import {coachingKeys} from './coaching.keys';

export function useRemoveCoachClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (relationshipId: string) => removeCoachClient(relationshipId),
        onSuccess: () => {
            void queryClient.invalidateQueries({queryKey: coachingKeys.clients()});
        },
    });
}