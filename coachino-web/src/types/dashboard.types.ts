export interface CoachPlatformSubscription {
    hasActiveSubscription: boolean;
    subscriptionId?: string;
    planId?: string;
    planTitle?: string;
    maxClients: number;
    expiresAt?: string | null;
    activeClientsCount: number;
    remainingCapacity: number;
}

export interface CoachDashboardStats {
    activeClientsCount: number;
    totalClientsCount: number;
    activeProgramsCount: number;
    templatesCount: number;
    expiringSoonCount: number;
}

export interface ExpiringSoonClientItem {
    id: string;
    clientId?: string;
    fullName?: string | null;
    phone?: string;
    avatarUrl?: string | null;
    planTitle?: string | null;
    expiresAt: string;
    daysLeft?: number;
}

export interface RecentClientLogItem {
    id: string;
    type?: 'WORKOUT' | 'DIET' | 'WEIGHT' | 'CHECKIN' | string;
    title?: string;
    description?: string;
    createdAt: string;
    client?: {
        id: string;
        fullName?: string | null;
        avatarUrl?: string | null;
    } | null;
}

export interface CoachDashboardResponse {
    subscription: CoachPlatformSubscription;
    stats: CoachDashboardStats;
    expiringSoonClients: ExpiringSoonClientItem[];
    recentClientLogs: RecentClientLogItem[];
}

export interface ClientDashboardActiveCoach {
    relationshipId: string;
    expiresAt: string;
    hasAssessment: boolean;
    coach: {
        id: string;
        fullName: string | null;
        avatarUrl?: string | null;
        slug?: string | null;
        brandLogoUrl?: string | null;
    };
}

export interface ClientDashboardProgramsSummary {
    activeWorkoutCount: number;
    activeDietCount: number;
}

export interface ClientDashboardWeightPoint {
    date: string;
    weight: number;
}

export interface ClientDashboardProgressSummary {
    totalLogs: number;
    completedCount: number;
    partialCount: number;
    skippedCount: number;
    adherenceRate: number;
    latestWeight: number | null;
    weightHistory: ClientDashboardWeightPoint[];
}

export interface ClientDashboardResponse {
    activeCoaches: ClientDashboardActiveCoach[];
    programsSummary: ClientDashboardProgramsSummary;
    progressSummary: ClientDashboardProgressSummary;
}