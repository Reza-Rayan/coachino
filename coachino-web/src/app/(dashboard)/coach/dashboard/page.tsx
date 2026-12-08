'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoachDashboard } from '@/hooks/dashboard';
import { CoachExpiringClientsCard } from './_components/coach-expiring-clients-card';
import { CoachQuickActionsCard } from './_components/coach-quick-actions-card';
import { CoachRecentLogsCard } from './_components/coach-recent-logs-card';
import { CoachStatsGrid } from './_components/coach-stats-grid';
import { CoachSubscriptionCard } from './_components/coach-subscription-card';

export default function CoachDashboardPage() {
    const { data, isLoading, isError, refetch, isFetching } = useCoachDashboard();

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-48 animate-pulse rounded-[2rem] border border-border/60 bg-card/60" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div
                            key={i}
                            className="h-32 animate-pulse rounded-2xl border border-border/60 bg-card/60"
                        />
                    ))}
                </div>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="h-72 animate-pulse rounded-3xl border border-border/60 bg-card/60 lg:col-span-6" />
                    <div className="h-72 animate-pulse rounded-3xl border border-border/60 bg-card/60 lg:col-span-6" />
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/75 p-8 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                    <AlertCircle className="size-6" />
                </div>
                <h2 className="mt-4 text-base font-black text-foreground">
                    خطا در دریافت اطلاعات داشبورد مربی
                </h2>
                <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                    ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.
                </p>
                <Button
                    onClick={() => void refetch()}
                    className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                >
                    <RefreshCw className="size-3.5" />
                    <span>تلاش مجدد</span>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <CoachSubscriptionCard
                subscription={data?.subscription}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
            />

            <CoachStatsGrid stats={data?.stats} />

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                    <CoachExpiringClientsCard
                        clients={data?.expiringSoonClients ?? []}
                    />
                </div>

                <div className="lg:col-span-6">
                    <CoachRecentLogsCard logs={data?.recentClientLogs ?? []} />
                </div>
            </section>

            <CoachQuickActionsCard />
        </div>
    );
}