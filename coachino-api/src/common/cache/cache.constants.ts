export const CACHE_TTL = {
  ONE_MINUTE: 60 * 1000,
  FIVE_MINUTES: 5 * 60 * 1000,
  TEN_MINUTES: 10 * 60 * 1000,
  ONE_HOUR: 60 * 60 * 1000,
} as const;

export const CACHE_KEYS = {
  PLANS_ACTIVE: 'plans:active',
  PLAN_BY_ID: (id: string) => `plans:item:${id}`,
  COACH_BY_SLUG: (slug: string) =>
    `users:coach:slug:${slug.toLowerCase().trim()}`,
  COACHES_LIST_PREFIX: 'users:coaches:list',
  COACHES_LIST: (queryHash: string) => `users:coaches:list:${queryHash}`,
  COACH_CAPACITY: (coachId: string) =>
    `subscriptions:coach:capacity:${coachId}`,
  COACH_ACTIVE_CLIENTS_COUNT: (coachId: string) =>
    `coaching:coach:active-count:${coachId}`,
  CLIENT_COACHES: (clientId: string) => `coaching:client:coaches:${clientId}`,
  CLIENT_ACTIVE_PROGRAMS: (clientId: string) =>
    `programs:client:active:${clientId}`,
  COACH_TEMPLATES: (coachId: string) => `programs:coach:templates:${coachId}`,
  CLIENT_PROGRESS_SUMMARY: (clientId: string) =>
    `progress:client:summary:${clientId}`,
  DASHBOARD_COACH: (coachId: string) => `dashboard:coach:${coachId}`,
  DASHBOARD_ADMIN: 'dashboard:admin:overview',
  DASHBOARD_CLIENT: (clientId: string) => `dashboard:client:${clientId}`,
} as const;
