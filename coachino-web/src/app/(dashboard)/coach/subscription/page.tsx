'use client';

import {useState} from 'react';
import {AlertCircle, RefreshCw} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useMySubscriptions, usePlatformPlans,} from '@/hooks/subscriptions';
import type {PlatformPlan} from '@/types/subscription.types';
import {PlatformPlansGrid} from './_components/platform-plans-grid';
import {RequestSubscriptionModal} from './_components/request-subscription-modal';
import {SubscriptionHistoryTable} from './_components/subscription-history-table';
import {SubscriptionOverviewCard} from './_components/subscription-overview-card';

export default function CoachSubscriptionPage() {
    const [selectedPlan, setSelectedPlan] = useState<PlatformPlan | null>(null);

    const {
        data: plans = [],
        isLoading: isPlansLoading,
        isError: isPlansError,
        refetch: refetchPlans,
    } = usePlatformPlans();

    const {
        data: mySubData,
        isLoading: isMySubLoading,
        isError: isMySubError,
        refetch: refetchMySub,
    } = useMySubscriptions();

    const isLoading = isPlansLoading || isMySubLoading;
    const isError = isPlansError || isMySubError;

    const hasPendingRequest = Boolean(
        mySubData?.history?.some((item) => item.status === 'PENDING'),
    );

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-44 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {Array.from({length: 3}).map((_, i) => (
                        <div
                            key={i}
                            className="h-80 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"
                        />
                    ))}
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div
                className="flex min-h-[45vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/80 p-8 text-center">
                <AlertCircle className="size-10 text-destructive"/>
                <h2 className="mt-3 text-base font-black text-foreground">
                    خطا در دریافت اطلاعات اشتراک
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                    لطفاً اتصال اینترنت را بررسی کرده و دوباره تلاش کنید.
                </p>
                <Button
                    onClick={() => {
                        void refetchPlans();
                        void refetchMySub();
                    }}
                    className="mt-4 h-10 rounded-xl px-5 text-xs font-bold"
                >
                    <RefreshCw className="size-3.5"/>
                    <span>تلاش مجدد</span>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <SubscriptionOverviewCard data={mySubData}/>

            <PlatformPlansGrid
                plans={plans}
                activePlanId={mySubData?.activeSubscription?.planId}
                hasPendingRequest={hasPendingRequest}
                onSelectPlan={setSelectedPlan}
            />

            <SubscriptionHistoryTable items={mySubData?.history ?? []}/>

            <RequestSubscriptionModal
                plan={selectedPlan}
                onClose={() => setSelectedPlan(null)}
            />
        </div>
    );
}