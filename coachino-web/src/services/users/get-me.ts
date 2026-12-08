import { apiClient } from '@/lib/api-client';
import type { User } from '@/types/user.types';

export async function getMe(): Promise<User> {
    const { data } = await apiClient.get<User>('/users/me');
    return data;
}