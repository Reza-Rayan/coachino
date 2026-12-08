import {apiClient} from '@/lib/api-client';
import type {CoachingPlan, CreatePlanPayload, PlansListParams, UpdatePlanPayload,} from '@/types/plan.types';

interface ApiResponse<T> {
    success?: boolean;
    data?: T;
}

function unwrapData<T>(payload: ApiResponse<T> | T): T {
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

export const planService = {
    async getAllPlans(params?: PlansListParams): Promise<CoachingPlan[]> {
        const {data} = await apiClient.get<
            ApiResponse<CoachingPlan[] | { items: CoachingPlan[] }> | CoachingPlan[]
        >('/plans', {params});

        const unwrapped = unwrapData(data);
        if (Array.isArray(unwrapped)) return unwrapped;
        if (unwrapped && typeof unwrapped === 'object' && 'items' in unwrapped) {
            return unwrapped.items ?? [];
        }
        return [];
    },

    async getCoachPlans(coachId: string): Promise<CoachingPlan[]> {
        const {data} = await apiClient.get<
            ApiResponse<CoachingPlan[]> | CoachingPlan[]
        >(`/plans/coach/${coachId}`);
        return unwrapData(data);
    },

    async getMyPlans(): Promise<CoachingPlan[]> {
        const {data} = await apiClient.get<
            ApiResponse<CoachingPlan[]> | CoachingPlan[]
        >('/plans/my');
        return unwrapData(data);
    },

    async getPlanById(planId: string): Promise<CoachingPlan> {
        const {data} = await apiClient.get<
            ApiResponse<CoachingPlan> | CoachingPlan
        >(`/plans/${planId}`);
        return unwrapData(data);
    },

    async createPlan(payload: CreatePlanPayload): Promise<CoachingPlan> {
        const {data} = await apiClient.post<
            ApiResponse<CoachingPlan> | CoachingPlan
        >('/plans', payload);
        return unwrapData(data);
    },

    async updatePlan(
        planId: string,
        payload: UpdatePlanPayload,
    ): Promise<CoachingPlan> {
        const {data} = await apiClient.patch<
            ApiResponse<CoachingPlan> | CoachingPlan
        >(`/plans/${planId}`, payload);
        return unwrapData(data);
    },

    async deletePlan(planId: string): Promise<void> {
        await apiClient.delete(`/plans/${planId}`);
    },
};