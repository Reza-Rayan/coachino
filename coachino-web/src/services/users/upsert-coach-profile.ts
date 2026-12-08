import { apiClient } from '@/lib/api-client';
import type { UpsertCoachProfileDto, User } from '@/types/user.types';

export async function upsertCoachProfile(
    payload: UpsertCoachProfileDto,
): Promise<User> {
    const { data } = await apiClient.put<User>(
        '/users/me/coach-profile',
        payload,
    );
    return data;
}