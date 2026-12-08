import { apiClient } from '@/lib/api-client';
import type {
    AssignProgramTemplateDto,
    CreateProgramDto,
    GenerateAiProgramDraftDto,
    GetProgramTemplatesParams,
    Program,
    UpdateProgramDto,
} from '@/types/program.types';

function unwrapData<T>(raw: unknown): T {
    if (raw && typeof raw === 'object' && 'data' in raw) {
        const inner = (raw as { data?: unknown }).data;
        if (inner !== undefined) {
            return inner as T;
        }
    }
    return raw as T;
}

function unwrapArray<T>(raw: unknown): T[] {
    const unwrapped = unwrapData<unknown>(raw);
    if (Array.isArray(unwrapped)) {
        return unwrapped as T[];
    }
    if (
        unwrapped &&
        typeof unwrapped === 'object' &&
        Array.isArray((unwrapped as { items?: unknown }).items)
    ) {
        return (unwrapped as { items: T[] }).items;
    }
    return [];
}

export async function createProgram(
    payload: CreateProgramDto,
): Promise<Program> {
    const { data } = await apiClient.post('/programs', payload);
    return unwrapData<Program>(data);
}

export async function updateProgram(
    id: string,
    payload: UpdateProgramDto,
): Promise<Program> {
    const { data } = await apiClient.patch(`/programs/${id}`, payload);
    return unwrapData<Program>(data);
}

export async function deleteProgram(id: string): Promise<void> {
    await apiClient.delete(`/programs/${id}`);
}

export async function generateAiProgramDraft(
    payload: GenerateAiProgramDraftDto,
): Promise<CreateProgramDto> {
    const { data } = await apiClient.post('/programs/ai-draft', payload);
    return unwrapData<CreateProgramDto>(data);
}

export async function getClientPrograms(clientId: string): Promise<Program[]> {
    const { data } = await apiClient.get(`/programs/client/${clientId}`);
    return unwrapArray<Program>(data);
}

export async function getMyPrograms(): Promise<Program[]> {
    const { data } = await apiClient.get('/programs/my');
    return unwrapArray<Program>(data);
}

export async function getProgramTemplates(
    params?: GetProgramTemplatesParams,
): Promise<Program[]> {
    const { data } = await apiClient.get('/programs/templates', { params });
    return unwrapArray<Program>(data);
}

export async function assignProgramTemplate(
    templateId: string,
    payload: AssignProgramTemplateDto,
): Promise<Program> {
    const { data } = await apiClient.post(
        `/programs/templates/${templateId}/assign`,
        payload,
    );
    return unwrapData<Program>(data);
}