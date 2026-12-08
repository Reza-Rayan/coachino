import { apiClient } from '@/lib/api-client';
import type { User } from '@/types/user.types';

export async function unblockUser(id: string): Promise<User> {
    const { data } = await apiClient.patch<User>(`/users/${id}/unblock`);
    return data;
}