import { useQuery } from '@tanstack/react-query';
import { getCoachDashboard } from '@/services/dashboard.service';
import { dashboardKeys } from './dashboard.keys';

export function useCoachDashboard() {
    return useQuery({
        queryKey: dashboardKeys.coach(),
        queryFn: getCoachDashboard,
    });
}