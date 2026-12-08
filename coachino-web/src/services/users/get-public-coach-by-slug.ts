import { apiClient } from '@/lib/api-client';
import type { PublicCoachDetail } from '@/types/user.types';

interface ApiSingleResponse<T> {
    success: boolean;
    statusCode: number;
    message: string;
    data: T;
    timestamp: string;
}

export async function getPublicCoachBySlug(
    slug: string,
): Promise<PublicCoachDetail> {
    const { data } = await apiClient.get<ApiSingleResponse<PublicCoachDetail>>(
        `/users/coaches/${encodeURIComponent(slug)}`,
    );

    return data.data;
}