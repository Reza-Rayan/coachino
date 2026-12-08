import type {ApiPaginatedResponse, PaginatedResult, PaginationMeta,} from './api.types';

export type {ApiPaginatedResponse, PaginatedResult, PaginationMeta};
export type PaginatedResponse<T> = ApiPaginatedResponse<T>;


export type UserRole = 'CLIENT' | 'COACH' | 'ADMIN';

export interface PricingPlan {
    id: string;
    title: string;
    durationDays: number;
    priceToman: number;
    includesDiet: boolean;
    includesWorkout: boolean;
    features?: string[];
    description?:string;
}

export type CoachPricingPlan = PricingPlan;

export interface CoachProfile {
    id: string;
    userId: string;
    slug: string;
    bio: string | null;
    brandLogoUrl: string | null;
    pricingPlans: PricingPlan[];
    cardNumber?: string | null;
    cardOwnerName?: string | null;
    subscriptionTier?: 'FREE' | 'PRO' | 'VIP' | string;
    subscriptionExpiresAt?: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface User {
    id: string;
    phone: string;
    fullName: string | null;
    avatarUrl: string | null;
    role: UserRole;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    coachProfile?: CoachProfile | null;
}

export interface PublicCoachListItem {
    coachProfileId: string;
    slug: string;
    fullName: string | null;
    avatarUrl: string | null;
    bio: string | null;
    brandLogoUrl: string | null;
    pricingPlans: PricingPlan[];
}

export interface PublicCoachDetail extends PublicCoachListItem {
    paymentInfo: {
        cardNumber: string | null;
        cardOwnerName: string | null;
    };
}

export interface GetUsersParams {
    page?: number;
    limit?: number;
    search?: string;
    role?: UserRole;
    isActive?: boolean;
}

export interface GetPublicCoachesParams {
    page?: number;
    limit?: number;
    search?: string;
}

export interface UpdateProfileDto {
    fullName?: string;
    avatarUrl?: string;
}

export interface UpsertCoachProfileDto {
    slug: string;
    bio?: string;
    brandLogoUrl?: string;
    pricingPlans?: PricingPlan[];
    cardNumber?: string;
    cardOwnerName?: string;
}