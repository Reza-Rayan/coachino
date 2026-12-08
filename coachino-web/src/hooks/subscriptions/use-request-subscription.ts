import {useMutation, useQueryClient} from '@tanstack/react-query';
import {requestSubscription} from '@/services/subscriptions.service';
import type {RequestSubscriptionDto} from '@/types/subscription.types';
import {subscriptionsKeys} from './subscriptions.keys';

export function useRequestSubscription() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: RequestSubscriptionDto) =>
            requestSubscription(payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({queryKey: subscriptionsKeys.my()});
        },
    });
}