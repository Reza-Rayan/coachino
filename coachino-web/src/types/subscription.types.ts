export type SubscriptionStatus =
    | 'PENDING'
    | 'ACTIVE'
    | 'EXPIRED'
    | 'REJECTED'
    | string;

export interface PlatformPlan {
    id: string;
    name: string;
    slug?: string;
    description?: string | null;
    priceToman: number;
    durationDays: number;
    maxClients: number;
    features?: string[];
    isActive: boolean;
    isPopular?: boolean;
}

export interface CoachSubscriptionItem {
    id: string;
    coachId: string;
    planId: string;
    status: SubscriptionStatus;
    receiptUrl?: string | null;
    trackingCode?: string | null;
    adminNote?: string | null;
    startDate?: string | null;
    endDate?: string | null;
    plan?: PlatformPlan;
    coach?: {
        id: string;
        fullName: string | null;
        phone: string;
    };
    createdAt: string;
    updatedAt: string;
}

export interface MySubscriptionsResponse {
    activeSubscription?: CoachSubscriptionItem | null;
    capacity?: {
        activeClientsCount: number;
        maxClients: number;
        remainingSlots: number;
    };
    history: CoachSubscriptionItem[];
}

export interface RequestSubscriptionDto {
    planId: string;
    receiptUrl?: string;
    trackingCode?: string;
}

export interface ReviewSubscriptionDto {
    action: 'APPROVE' | 'REJECT';
    adminNote?: string;
}

export interface GetAdminSubscriptionsParams {
    page?: number;
    limit?: number;
    status?: SubscriptionStatus;
}