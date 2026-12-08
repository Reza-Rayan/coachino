import { apiClient } from '@/lib/api-client';
import type { User } from '@/types/user.types';

export async function getUserById(id: string): Promise<User> {
    const { data } = await apiClient.get<User>(`/users/${id}`);
    return data;
}