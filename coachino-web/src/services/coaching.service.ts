import {apiClient} from '@/lib/api-client';
import type {
    AddCoachClientDto,
    ClientCoachRelationship,
    CoachClientRelationship,
    CoachClientsListResponse,
    ExtendCoachClientDto,
    GetCoachClientsParams,
    UpdateClientAssessmentDto,
} from '@/types/coaching.types';

function unwrapData<T>(raw: unknown): T {
    if (raw && typeof raw === 'object' && 'data' in raw) {
        const inner = (raw as { data?: unknown }).data;
        if (inner !== undefined) {
            return inner as T;
        }
    }
    return raw as T;
}

function normalizeClientsList(raw: unknown): CoachClientsListResponse {
    const payload = unwrapData<Record<string, unknown>>(raw) ?? {};

    if (Array.isArray(payload)) {
        return {
            items: payload as CoachClientRelationship[],
            meta: {
                total: payload.length,
                page: 1,
                limit: payload.length || 10,
                totalPages: 1,
            },
        };
    }

    const items = Array.isArray(payload.items)
        ? (payload.items as CoachClientRelationship[])
        : Array.isArray(payload.clients)
            ? (payload.clients as CoachClientRelationship[])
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
        capacity: payload.capacity as CoachClientsListResponse['capacity'],
    };
}

export async function getCoachClients(
    params?: GetCoachClientsParams,
): Promise<CoachClientsListResponse> {
    const {data} = await apiClient.get('/coaching/clients', {params});
    return normalizeClientsList(data);
}

export async function addCoachClient(
    payload: AddCoachClientDto,
): Promise<CoachClientRelationship> {
    const {data} = await apiClient.post('/coaching/clients', payload);
    return unwrapData<CoachClientRelationship>(data);
}

export async function getCoachClientDetails(
    relationshipId: string,
): Promise<CoachClientRelationship> {
    const {data} = await apiClient.get(`/coaching/clients/${relationshipId}`);
    return unwrapData<CoachClientRelationship>(data);
}

export async function extendCoachClient(
    relationshipId: string,
    payload: ExtendCoachClientDto,
): Promise<CoachClientRelationship> {
    const {data} = await apiClient.patch(
        `/coaching/clients/${relationshipId}/extend`,
        payload,
    );
    return unwrapData<CoachClientRelationship>(data);
}

export async function removeCoachClient(relationshipId: string): Promise<void> {
    await apiClient.delete(`/coaching/clients/${relationshipId}`);
}

export async function getMyCoaches(): Promise<ClientCoachRelationship[]> {
    const {data} = await apiClient.get('/coaching/my-coaches');
    const unwrapped = unwrapData<unknown>(data);
    if (Array.isArray(unwrapped)) {
        return unwrapped as ClientCoachRelationship[];
    }
    if (
        unwrapped &&
        typeof unwrapped === 'object' &&
        Array.isArray((unwrapped as { items?: unknown }).items)
    ) {
        return (unwrapped as { items: ClientCoachRelationship[] }).items;
    }
    return [];
}

export async function updateMyAssessment(
    relationshipId: string,
    payload: UpdateClientAssessmentDto,
): Promise<ClientCoachRelationship> {
    const {data} = await apiClient.patch(
        `/coaching/my-coaches/${relationshipId}/assessment`,
        payload,
    );
    return unwrapData<ClientCoachRelationship>(data);
}