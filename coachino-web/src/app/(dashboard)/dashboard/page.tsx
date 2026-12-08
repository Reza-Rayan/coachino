'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useClientDashboard } from '@/hooks/dashboard';
import { ClientActiveCoachesCard } from './_components/client-active-coaches-card';
import { ClientProgressOverviewCard } from './_components/client-progress-overview-card';
import { ClientQuickActionsCard } from './_components/client-quick-actions-card';
import { ClientStatsGrid } from './_components/client-stats-grid';
import { ClientWelcomeBanner } from './_components/client-welcome-banner';

export default function ClientDashboardPage() {
    const { data, isLoading, isError, refetch, isFetching } =
        useClientDashboard();

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-44 animate-pulse rounded-[2rem] border border-border/60 bg-card/60" />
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
                    خطا در دریافت اطلاعات داشبورد ورزشکار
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

    const activeCoaches = data?.activeCoaches ?? [];

    return (
        <div className="space-y-6">
            <ClientWelcomeBanner
                activeCoaches={activeCoaches}
                adherenceRate={data?.progressSummary?.adherenceRate}
                isFetching={isFetching}
                onRefresh={() => void refetch()}
            />

            <ClientStatsGrid
                activeCoachesCount={activeCoaches.length}
                programsSummary={data?.programsSummary}
                progressSummary={data?.progressSummary}
            />

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                    <ClientActiveCoachesCard coaches={activeCoaches} />
                </div>

                <div className="lg:col-span-6">
                    <ClientProgressOverviewCard progress={data?.progressSummary} />
                </div>
            </section>

            <ClientQuickActionsCard />
        </div>
    );
}