import { apiClient } from '@/lib/api-client';
import type { User } from '@/types/user.types';

export async function blockUser(id: string): Promise<User> {
    const { data } = await apiClient.patch<User>(`/users/${id}/block`);
    return data;
}