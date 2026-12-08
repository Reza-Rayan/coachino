import {apiClient} from '@/lib/api-client';
import type {
    CoachSubscriptionItem,
    GetAdminSubscriptionsParams,
    MySubscriptionsResponse,
    PlatformPlan,
    RequestSubscriptionDto,
    ReviewSubscriptionDto,
} from '@/types/subscription.types';

function unwrapData<T>(raw: unknown): T {
    if (raw && typeof raw === 'object' && 'data' in raw) {
        const inner = (raw as { data?: unknown }).data;
        if (inner !== undefined) {
            return inner as T;
        }
    }
    return raw as T;
}

export async function getActivePlatformPlans(): Promise<PlatformPlan[]> {
    const {data} = await apiClient.get('/plans');
    const unwrapped = unwrapData<unknown>(data);
    if (Array.isArray(unwrapped)) {
        return unwrapped as PlatformPlan[];
    }
    if (
        unwrapped &&
        typeof unwrapped === 'object' &&
        Array.isArray((unwrapped as { items?: unknown }).items)
    ) {
        return (unwrapped as { items: PlatformPlan[] }).items;
    }
    return [];
}

export async function getMySubscriptions(): Promise<MySubscriptionsResponse> {
    const {data} = await apiClient.get('/subscriptions/my');
    const payload = unwrapData<Record<string, unknown>>(data) ?? {};

    if (Array.isArray(payload)) {
        const list = payload as CoachSubscriptionItem[];
        return {
            activeSubscription: list.find((s) => s.status === 'ACTIVE') ?? null,
            history: list,
        };
    }

    const history = Array.isArray(payload.history)
        ? (payload.history as CoachSubscriptionItem[])
        : Array.isArray(payload.subscriptions)
            ? (payload.subscriptions as CoachSubscriptionItem[])
            : Array.isArray(payload.items)
                ? (payload.items as CoachSubscriptionItem[])
                : [];

    return {
        activeSubscription:
            (payload.activeSubscription as CoachSubscriptionItem | null | undefined) ??
            history.find((s) => s.status === 'ACTIVE') ??
            null,
        capacity: payload.capacity as MySubscriptionsResponse['capacity'],
        history,
    };
}

export async function requestSubscription(
    payload: RequestSubscriptionDto,
): Promise<CoachSubscriptionItem> {
    const {data} = await apiClient.post('/subscriptions/request', payload);
    return unwrapData<CoachSubscriptionItem>(data);
}

export async function getAdminSubscriptions(
    params?: GetAdminSubscriptionsParams,
): Promise<{
    items: CoachSubscriptionItem[];
    meta: { total: number; page: number; limit: number; totalPages: number };
}> {
    const safeParams = params
        ? {
            ...params,
            limit: params.limit ? Math.min(params.limit, 50) : undefined,
        }
        : undefined;

    const {data} = await apiClient.get('/subscriptions/admin', {
        params: safeParams,
    });
    const payload = unwrapData<Record<string, unknown>>(data) ?? {};

    const items = Array.isArray(payload.items)
        ? (payload.items as CoachSubscriptionItem[])
        : Array.isArray(payload)
            ? (payload as CoachSubscriptionItem[])
            : [];

    const rawMeta = (payload.meta as Record<string, unknown> | undefined) ?? {};
    const total = Number(rawMeta.total ?? payload.total ?? items.length) || 0;
    const page = Number(rawMeta.page ?? payload.page ?? 1) || 1;
    const limit = Number(rawMeta.limit ?? payload.limit ?? 10) || 10;
    const totalPages =
        Number(
            rawMeta.totalPages ??
            payload.totalPages ??
            Math.max(1, Math.ceil(total / limit)),
        ) || 1;

    return {
        items,
        meta: {total, page, limit, totalPages},
    };
}

export async function reviewSubscription(
    id: string,
    payload: ReviewSubscriptionDto,
): Promise<CoachSubscriptionItem> {
    const {data} = await apiClient.patch(
        `/subscriptions/admin/${id}/review`,
        payload,
    );
    return unwrapData<CoachSubscriptionItem>(data);
}