export type ProgressLogStatus = 'COMPLETED' | 'PARTIAL' | 'SKIPPED' | string;

export interface ProgressLogItem {
    id: string;
    clientId: string;
    programId?: string | null;
    dayNumber?: number | null;
    logDate: string;
    status: ProgressLogStatus;
    weightKg?: number | null;
    clientNote?: string | null;
    photoUrl?: string | null;
    program?: {
        id: string;
        title: string;
        type: 'WORKOUT' | 'DIET' | string;
    } | null;
    createdAt: string;
    updatedAt: string;
}

export interface UpsertProgressLogDto {
    programId?: string;
    dayNumber?: number;
    logDate: string;
    status: 'COMPLETED' | 'PARTIAL' | 'SKIPPED' | string;
    weightKg?: number;
    clientNote?: string;
    photoUrl?: string;
}

export interface WeightTrendPoint {
    date: string;
    weightKg: number;
}

export interface ProgressSummaryData {
    adherencePercentage: number;
    totalLogsCount?: number;
    completedLogsCount?: number;
    latestWeightKg?: number | null;
    startWeightKg?: number | null;
    weightChangeKg?: number | null;
    weightTrend: WeightTrendPoint[];
}

export interface ClientProgressReportResponse {
    summary: ProgressSummaryData;
    logs: ProgressLogItem[];
}

export interface GetMyProgressLogsParams {
    page?: number;
    limit?: number;
    programId?: string;
    fromDate?: string;
    toDate?: string;
}

export interface MyProgressLogsListResponse {
    items: ProgressLogItem[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}