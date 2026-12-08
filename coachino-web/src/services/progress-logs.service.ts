import {apiClient} from '@/lib/api-client';
import type {
    ClientProgressReportResponse,
    GetMyProgressLogsParams,
    MyProgressLogsListResponse,
    ProgressLogItem,
    ProgressSummaryData,
    UpsertProgressLogDto,
    WeightTrendPoint,
} from '@/types/progress-log.types';

function unwrapData<T>(raw: unknown): T {
    if (raw && typeof raw === 'object' && 'data' in raw) {
        const inner = (raw as { data?: unknown }).data;
        if (inner !== undefined) {
            return inner as T;
        }
    }
    return raw as T;
}

function normalizeSummary(raw: unknown): ProgressSummaryData {
    const obj = (raw as Record<string, unknown> | undefined) ?? {};
    const trendRaw = Array.isArray(obj.weightTrend)
        ? obj.weightTrend
        : Array.isArray(obj.weights)
            ? obj.weights
            : [];

    const weightTrend: WeightTrendPoint[] = trendRaw
        .filter((item): item is Record<string, unknown> =>
            Boolean(item && typeof item === 'object'),
        )
        .map((item) => ({
            date: String(item.date ?? item.logDate ?? ''),
            weightKg: Number(item.weightKg ?? item.weight ?? 0),
        }));

    return {
        adherencePercentage:
            Number(obj.adherencePercentage ?? obj.adherence ?? 0) || 0,
        totalLogsCount:
            obj.totalLogsCount !== undefined ? Number(obj.totalLogsCount) : undefined,
        completedLogsCount:
            obj.completedLogsCount !== undefined
                ? Number(obj.completedLogsCount)
                : undefined,
        latestWeightKg:
            obj.latestWeightKg !== undefined && obj.latestWeightKg !== null
                ? Number(obj.latestWeightKg)
                : null,
        startWeightKg:
            obj.startWeightKg !== undefined && obj.startWeightKg !== null
                ? Number(obj.startWeightKg)
                : null,
        weightChangeKg:
            obj.weightChangeKg !== undefined && obj.weightChangeKg !== null
                ? Number(obj.weightChangeKg)
                : null,
        weightTrend,
    };
}

export async function upsertProgressLog(
    payload: UpsertProgressLogDto,
): Promise<ProgressLogItem> {
    const {data} = await apiClient.post('/progress-logs', payload);
    return unwrapData<ProgressLogItem>(data);
}

export async function deleteProgressLog(id: string): Promise<void> {
    await apiClient.delete(`/progress-logs/${id}`);
}

export async function getClientProgressLogs(
    clientId: string,
): Promise<ClientProgressReportResponse> {
    const {data} = await apiClient.get(`/progress-logs/client/${clientId}`);
    const payload = unwrapData<Record<string, unknown>>(data) ?? {};

    const summarySource =
        payload.summary && typeof payload.summary === 'object'
            ? payload.summary
            : payload;

    const logs = Array.isArray(payload.logs)
        ? (payload.logs as ProgressLogItem[])
        : Array.isArray(payload.items)
            ? (payload.items as ProgressLogItem[])
            : Array.isArray(payload.dailyLogs)
                ? (payload.dailyLogs as ProgressLogItem[])
                : [];

    return {
        summary: normalizeSummary(summarySource),
        logs,
    };
}

export async function getMyProgressLogs(
    params?: GetMyProgressLogsParams,
): Promise<MyProgressLogsListResponse> {
    const safeParams = params
        ? {
            ...params,
            limit: params.limit ? Math.min(params.limit, 50) : undefined,
        }
        : undefined;

    const {data} = await apiClient.get('/progress-logs/my', {
        params: safeParams,
    });
    const payload = unwrapData<Record<string, unknown>>(data) ?? {};

    const items = Array.isArray(payload.items)
        ? (payload.items as ProgressLogItem[])
        : Array.isArray(payload)
            ? (payload as ProgressLogItem[])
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

export async function getMyProgressSummary(): Promise<ProgressSummaryData> {
    const {data} = await apiClient.get('/progress-logs/my/summary');
    const payload = unwrapData<unknown>(data);
    return normalizeSummary(payload);
}