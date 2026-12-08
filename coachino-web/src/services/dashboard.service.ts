import { apiClient } from '@/lib/api-client';
import type {
    ClientDashboardResponse,
    CoachDashboardResponse,
} from '@/types/dashboard.types';

interface ApiEnvelope<T> {
    success?: boolean;
    data?: T;
}

function unwrapPayload<T>(payload: ApiEnvelope<T> | T): T {
    if (
        payload &&
        typeof payload === 'object' &&
        'data' in payload &&
        payload.data !== undefined
    ) {
        return payload.data;
    }
    return payload as T;
}

export async function getCoachDashboard(): Promise<CoachDashboardResponse> {
    const { data } = await apiClient.get<
        ApiEnvelope<CoachDashboardResponse> | CoachDashboardResponse
    >('/dashboard/coach');
    return unwrapPayload(data);
}

export async function getClientDashboard(): Promise<ClientDashboardResponse> {
    const { data } = await apiClient.get<
        ApiEnvelope<ClientDashboardResponse> | ClientDashboardResponse
    >('/dashboard/client');
    return unwrapPayload(data);
}