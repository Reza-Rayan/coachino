import type {GetCoachClientsParams} from '@/types/coaching.types';

export const coachingKeys = {
    all: ['coaching'] as const,
    clients: () => [...coachingKeys.all, 'clients'] as const,
    clientsList: (params?: GetCoachClientsParams) =>
        [...coachingKeys.clients(), params ?? {}] as const,
    clientDetail: (relationshipId: string) =>
        [...coachingKeys.clients(), 'detail', relationshipId] as const,
    myCoaches: () => [...coachingKeys.all, 'my-coaches'] as const,
};