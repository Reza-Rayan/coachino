export const dashboardKeys = {
    all: ['dashboard'] as const,
    coach: () => [...dashboardKeys.all, 'coach'] as const,
    client: () => [...dashboardKeys.all, 'client'] as const,
};