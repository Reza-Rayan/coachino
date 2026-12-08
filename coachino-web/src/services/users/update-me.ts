import { apiClient } from '@/lib/api-client';
import type { UpdateProfileDto, User } from '@/types/user.types';

export async function updateMe(payload: UpdateProfileDto): Promise<User> {
    const { data } = await apiClient.patch<User>('/users/me', payload);
    return data;
}