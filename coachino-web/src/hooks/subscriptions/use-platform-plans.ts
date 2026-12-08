import {useQuery} from '@tanstack/react-query';
import {getActivePlatformPlans} from '@/services/subscriptions.service';
import {subscriptionsKeys} from './subscriptions.keys';

export function usePlatformPlans() {
    return useQuery({
        queryKey: subscriptionsKeys.plans(),
        queryFn: getActivePlatformPlans,
    });
}