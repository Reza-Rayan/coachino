import {useQuery} from '@tanstack/react-query';
import {getClientDashboard} from '@/services/dashboard.service';
import {dashboardKeys} from './dashboard.keys';

export function useClientDashboard() {
    return useQuery({
        queryKey: dashboardKeys.client(),
        queryFn: getClientDashboard,
    });
}