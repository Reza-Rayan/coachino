export interface PlanCoachSummary {
    id: string;
    slug?: string | null;
    specialty?: string | null;
    isVerified?: boolean;
    user?: {
        fullName?: string | null;
        avatarUrl?: string | null;
    } | null;
}

export interface CoachingPlan {
    id: string;
    coachId: string;
    title: string;
    description?: string | null;
    durationDays: number;
    price: number;
    features: string[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    coach?: PlanCoachSummary | null;
}

export interface PlansListParams {
    search?: string;
    durationDays?: number;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'duration_asc';
}

export interface CreatePlanPayload {
    title: string;
    description?: string;
    durationDays: number;
    price: number;
    features?: string[];
    isActive?: boolean;
}

export type UpdatePlanPayload = Partial<CreatePlanPayload>;