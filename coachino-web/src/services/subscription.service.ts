import { apiClient } from '@/lib/api-client';
import type { CoachingPlan } from './plan.service';

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export type SubscriptionStatus =
    | 'PENDING_PAYMENT'
    | 'PENDING_APPROVAL'
    | 'ACTIVE'
    | 'EXPIRED'
    | 'REJECTED';

export interface Subscription {
    id: string;
    clientId: string;
    coachId: string;
    planId: string;
    status: SubscriptionStatus;
    receiptUrl?: string | null;
    adminNote?: string | null;
    startsAt?: string | null;
    expiresAt?: string | null;
    createdAt: string;
    updatedAt: string;
    plan?: CoachingPlan;
    client?: {
        id: string;
        fullName: string | null;
        phone: string;
        avatarUrl?: string | null;
    };
    coach?: {
        id: string;
        fullName: string | null;
        slug?: string;
        avatarUrl?: string | null;
    };
}

export interface CreateSubscriptionPayload {
    planId: string;
    receiptFile: File;
}

export interface ReviewSubscriptionPayload {
    status: 'ACTIVE' | 'REJECTED';
    adminNote?: string;
}

export const subscriptionService = {
    // Submit a new subscription request with a payment receipt image (Client)
    async createSubscription(payload: CreateSubscriptionPayload) {
        const formData = new FormData();
        formData.append('planId', payload.planId);
        formData.append('receipt', payload.receiptFile);

        const { data } = await apiClient.post<ApiResponse<Subscription>>(
            '/subscriptions',
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            },
        );
        return data.data;
    },

    // Fetch authenticated client's subscriptions
    async getMySubscriptions() {
        const { data } = await apiClient.get<ApiResponse<Subscription[]>>(
            '/subscriptions/my',
        );
        return data.data;
    },

    // Fetch coach's active and past students/subscriptions
    async getCoachSubscriptions(status?: SubscriptionStatus) {
        const { data } = await apiClient.get<ApiResponse<Subscription[]>>(
            '/subscriptions/coach',
            {
                params: status ? { status } : undefined,
            },
        );
        return data.data;
    },

    // Fetch all subscriptions for admin verification queue
    async getAdminSubscriptions(status?: SubscriptionStatus) {
        const { data } = await apiClient.get<ApiResponse<Subscription[]>>(
            '/subscriptions/admin',
            {
                params: status ? { status } : undefined,
            },
        );
        return data.data;
    },

    // Approve or reject a payment receipt (Admin)
    async reviewSubscription(subscriptionId: string, payload: ReviewSubscriptionPayload) {
        const { data } = await apiClient.patch<ApiResponse<Subscription>>(
            `/subscriptions/${subscriptionId}/review`,
            payload,
        );
        return data.data;
    },
};