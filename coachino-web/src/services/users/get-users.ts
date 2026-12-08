import { apiClient } from '@/lib/api-client';
import type {
    GetUsersParams,
    PaginatedResponse,
    User,
} from '@/types/user.types';

export async function getUsers(
    params?: GetUsersParams,
): Promise<PaginatedResponse<User>> {
    const { data } = await apiClient.get<PaginatedResponse<User>>('/users', {
        params,
    });
    return data;
}