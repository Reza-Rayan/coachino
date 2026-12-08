import {useQuery} from '@tanstack/react-query';
import {getMySubscriptions} from '@/services/subscriptions.service';
import {subscriptionsKeys} from './subscriptions.keys';

export function useMySubscriptions() {
    return useQuery({
        queryKey: subscriptionsKeys.my(),
        queryFn: getMySubscriptions,
    });
}