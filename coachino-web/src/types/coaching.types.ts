export type CoachingRelationshipStatus =
    | 'ACTIVE'
    | 'EXPIRED'
    | 'CANCELLED'
    | string;

export type ClientGender = 'MALE' | 'FEMALE' | string;

export interface ClientBodyAssessment {
    age?: number | null;
    gender?: ClientGender | null;
    heightCm?: number | null;
    weightKg?: number | null;
    goal?: string | null;
    medicalNotes?: string | null;
    progressPhotoUrls?: string[];
    updatedAt?: string;
}

export interface CoachingClientUserSummary {
    id: string;
    phone: string;
    fullName: string | null;
    avatarUrl: string | null;
    isActive?: boolean;
}

export interface CoachClientRelationship {
    id: string;
    coachId: string;
    clientId: string;
    status: CoachingRelationshipStatus;
    startDate?: string;
    expiresAt?: string | null;
    daysRemaining?: number;
    coachNote?: string | null;
    assessment?: ClientBodyAssessment | null;
    client: CoachingClientUserSummary;
    createdAt: string;
    updatedAt: string;
}

export interface CoachingCapacitySummary {
    activeClientsCount: number;
    maxClients: number;
    remainingSlots: number;
    subscriptionTier?: 'FREE' | 'PRO' | 'VIP' | string;
}

export interface CoachClientsListResponse {
    items: CoachClientRelationship[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
    capacity?: CoachingCapacitySummary;
}

export interface GetCoachClientsParams {
    page?: number;
    limit?: number;
    search?: string;
    status?: CoachingRelationshipStatus;
}

export interface AddCoachClientDto {
    phone: string;
    fullName?: string;
    durationDays: number;
    coachNote?: string;
}

export interface ExtendCoachClientDto {
    additionalDays: number;
    coachNote?: string;
}

export interface UpdateClientAssessmentDto {
    age?: number;
    gender?: 'MALE' | 'FEMALE';
    heightCm?: number;
    weightKg?: number;
    goal?: string;
    medicalNotes?: string;
    progressPhotoUrls?: string[];
}

export interface ClientCoachRelationship {
    id?: string;
    relationshipId: string;
    coachId?: string;
    clientId?: string;
    status: CoachingRelationshipStatus;
    startDate?: string;
    expiresAt?: string | null;
    daysRemaining?: number;
    coachNote?: string | null;
    assessment?: ClientBodyAssessment | null;
    coach: {
        id: string;
        fullName: string | null;
        avatarUrl: string | null;
        phone?: string;
        slug?: string | null;
        brandLogoUrl?: string | null;
        coachProfile?: {
            slug: string;
            bio: string | null;
            brandLogoUrl: string | null;
        } | null;
    };
    createdAt?: string;
    updatedAt?: string;
}