'use client';

import {useMutation, useQuery, useQueryClient,} from '@tanstack/react-query';
import {toast} from 'sonner';
import {planService} from '@/services/plan.service';
import type {CreatePlanPayload, PlansListParams, UpdatePlanPayload,} from '@/types/plan.types';

export const PLAN_QUERY_KEYS = {
    all: ['plans'] as const,
    list: (params?: PlansListParams) => ['plans', 'list', params] as const,
    coach: (coachId: string) => ['plans', 'coach', coachId] as const,
    my: ['plans', 'my'] as const,
    detail: (planId: string) => ['plans', 'detail', planId] as const,
};

export function usePublicPlans(params?: PlansListParams) {
    return useQuery({
        queryKey: PLAN_QUERY_KEYS.list(params),
        queryFn: () => planService.getAllPlans(params),
    });
}

export function useCoachPlans(coachId?: string) {
    return useQuery({
        queryKey: PLAN_QUERY_KEYS.coach(coachId ?? ''),
        queryFn: () => planService.getCoachPlans(coachId!),
        enabled: Boolean(coachId),
    });
}

export function useMyPlans() {
    return useQuery({
        queryKey: PLAN_QUERY_KEYS.my,
        queryFn: () => planService.getMyPlans(),
    });
}

export function usePlanDetail(planId?: string) {
    return useQuery({
        queryKey: PLAN_QUERY_KEYS.detail(planId ?? ''),
        queryFn: () => planService.getPlanById(planId!),
        enabled: Boolean(planId),
    });
}

export function useCreatePlan() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreatePlanPayload) => planService.createPlan(payload),
        onSuccess: () => {
            toast.success('پلن مربیگری با موفقیت ایجاد شد.');
            void queryClient.invalidateQueries({queryKey: PLAN_QUERY_KEYS.all});
        },
        onError: () => {
            toast.error('خطا در ایجاد پلن مربیگری.');
        },
    });
}

export function useUpdatePlan() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         planId,
                         payload,
                     }: {
            planId: string;
            payload: UpdatePlanPayload;
        }) => planService.updatePlan(planId, payload),
        onSuccess: () => {
            toast.success('تغییرات پلن ذخیره شد.');
            void queryClient.invalidateQueries({queryKey: PLAN_QUERY_KEYS.all});
        },
        onError: () => {
            toast.error('خطا در ویرایش پلن.');
        },
    });
}

export function useDeletePlan() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (planId: string) => planService.deletePlan(planId),
        onSuccess: () => {
            toast.success('پلن مربیگری حذف شد.');
            void queryClient.invalidateQueries({queryKey: PLAN_QUERY_KEYS.all});
        },
        onError: () => {
            toast.error('خطا در حذف پلن.');
        },
    });
}