import {useMutation, useQueryClient} from '@tanstack/react-query';
import {addCoachClient} from '@/services/coaching.service';
import type {AddCoachClientDto} from '@/types/coaching.types';
import {coachingKeys} from './coaching.keys';

export function useAddCoachClient() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: AddCoachClientDto) => addCoachClient(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({queryKey: coachingKeys.clients()});
        },
    });
}