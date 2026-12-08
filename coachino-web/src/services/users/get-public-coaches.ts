import { apiClient } from '@/lib/api-client';
import type {
    ApiPaginatedResponse,
    GetPublicCoachesParams,
    PaginatedResult,
    PublicCoachListItem,
} from '@/types/user.types';

export async function getPublicCoaches(
    params?: GetPublicCoachesParams,
): Promise<PaginatedResult<PublicCoachListItem>> {
    const { data } = await apiClient.get<
        ApiPaginatedResponse<PublicCoachListItem>
    >('/users/coaches', { params });

    return {
        items: Array.isArray(data?.data) ? data.data : [],
        meta: data?.meta ?? {
            total: 0,
            page: params?.page ?? 1,
            limit: params?.limit ?? 10,
            totalPages: 0,
        },
    };
}