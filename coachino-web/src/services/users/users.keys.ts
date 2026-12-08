import {GetPublicCoachesParams, GetUsersParams} from "@/types/user.types";

export const usersKeys = {
    all: ['users'] as const,
    lists: () => [...usersKeys.all, 'list'] as const,
    list: (params?: GetUsersParams) => [...usersKeys.lists(), params] as const,
    details: () => [...usersKeys.all, 'detail'] as const,
    detail: (id: string) => [...usersKeys.details(), id] as const,
    me: () => [...usersKeys.all, 'me'] as const,
    publicCoaches: () => [...usersKeys.all, 'public-coaches'] as const,
    publicCoachesList: (params?: GetPublicCoachesParams) =>
        [...usersKeys.publicCoaches(), params] as const,
    publicCoachDetail: (slug: string) =>
        [...usersKeys.publicCoaches(), 'slug', slug] as const,
};