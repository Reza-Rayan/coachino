import {keepPreviousData, useMutation, useQuery, useQueryClient,} from '@tanstack/react-query';
import {getAdminSubscriptions, reviewSubscription,} from '@/services/subscriptions.service';
import type {GetAdminSubscriptionsParams, ReviewSubscriptionDto,} from '@/types/subscription.types';
import {subscriptionsKeys} from './subscriptions.keys';

export function useAdminSubscriptions(params?: GetAdminSubscriptionsParams) {
    return useQuery({
        queryKey: subscriptionsKeys.adminList(params),
        queryFn: () => getAdminSubscriptions(params),
        placeholderData: keepPreviousData,
    });
}

export function useReviewSubscription() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         id,
                         payload,
                     }: {
            id: string;
            payload: ReviewSubscriptionDto;
        }) => reviewSubscription(id, payload),
        onSuccess: () => {
            void queryClient.invalidateQueries({queryKey: subscriptionsKeys.all});
        },
    });
}