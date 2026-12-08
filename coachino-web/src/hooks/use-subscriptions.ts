import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
    subscriptionService,
    type CreateSubscriptionPayload,
    type ReviewSubscriptionPayload,
    type SubscriptionStatus,
} from '@/services/subscription.service';

export const subscriptionKeys = {
    all: ['subscriptions'] as const,
    my: () => [...subscriptionKeys.all, 'my'] as const,
    coach: (status?: SubscriptionStatus) => [...subscriptionKeys.all, 'coach', status] as const,
    admin: (status?: SubscriptionStatus) => [...subscriptionKeys.all, 'admin', status] as const,
};

export function useMySubscriptions() {
    return useQuery({
        queryKey: subscriptionKeys.my(),
        queryFn: subscriptionService.getMySubscriptions,
    });
}

export function useCoachSubscriptions(status?: SubscriptionStatus) {
    return useQuery({
        queryKey: subscriptionKeys.coach(status),
        queryFn: () => subscriptionService.getCoachSubscriptions(status),
    });
}

export function useAdminSubscriptions(status?: SubscriptionStatus) {
    return useQuery({
        queryKey: subscriptionKeys.admin(status),
        queryFn: () => subscriptionService.getAdminSubscriptions(status),
    });
}

export function useCreateSubscription() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateSubscriptionPayload) =>
            subscriptionService.createSubscription(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: subscriptionKeys.my() });
            toast.success('درخواست اشتراک و فیش واریزی با موفقیت ثبت شد');
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });
}

export function useReviewSubscription() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         subscriptionId,
                         payload,
                     }: {
            subscriptionId: string;
            payload: ReviewSubscriptionPayload;
        }) => subscriptionService.reviewSubscription(subscriptionId, payload),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: subscriptionKeys.all });
            toast.success(
                variables.payload.status === 'ACTIVE'
                    ? 'اشتراک تایید و فعال شد'
                    : 'درخواست اشتراک رد شد',
            );
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });
}