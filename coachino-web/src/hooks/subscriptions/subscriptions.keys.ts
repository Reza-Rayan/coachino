import type {GetAdminSubscriptionsParams} from '@/types/subscription.types';

export const subscriptionsKeys = {
    all: ['subscriptions'] as const,
    plans: () => [...subscriptionsKeys.all, 'plans'] as const,
    my: () => [...subscriptionsKeys.all, 'my'] as const,
    adminList: (params?: GetAdminSubscriptionsParams) =>
        [...subscriptionsKeys.all, 'admin', params ?? {}] as const,
};