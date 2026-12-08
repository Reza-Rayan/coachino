'use client';

import {useMemo, useState} from 'react';
import {AlertCircle, Layers, RefreshCw} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {usePublicPlans} from '@/hooks/use-plans';
import {type PlanDurationFilter, PlansFilterBar, type PlanSortOption,} from './_components/plans-filter-bar';
import {PlansGridSkeleton} from './_components/plans-grid-skeleton';
import {PlansHero} from './_components/plans-hero';
import {PlanCard} from "@/components/shared/plan-card";

export default function PublicPlansPage() {
    const [search, setSearch] = useState('');
    const [duration, setDuration] = useState<PlanDurationFilter>('ALL');
    const [sortBy, setSortBy] = useState<PlanSortOption>('newest');

    const {data: plans = [], isLoading, isError, refetch} = usePublicPlans();

    const filteredPlans = useMemo(() => {
        const query = search.trim().toLowerCase();

        const list = plans
            .filter((plan) => plan.isActive !== false)
            .filter((plan) => {
                if (duration !== 'ALL' && plan.durationDays !== Number(duration)) {
                    return false;
                }
                if (!query) return true;

                const coachName = plan.coach?.user?.fullName?.toLowerCase() ?? '';
                const inTitle = plan.title.toLowerCase().includes(query);
                const inDesc = (plan.description ?? '').toLowerCase().includes(query);
                const inFeatures = (plan.features ?? []).some((f) =>
                    f.toLowerCase().includes(query),
                );

                return inTitle || inDesc || inFeatures || coachName.includes(query);
            });

        return [...list].sort((a, b) => {
            if (sortBy === 'price_asc') return a.price - b.price;
            if (sortBy === 'price_desc') return b.price - a.price;
            if (sortBy === 'duration_asc') return a.durationDays - b.durationDays;
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
    }, [plans, search, duration, sortBy]);

    return (
        <div className="min-h-dvh pb-20">
            <PlansHero totalPlans={plans.length}/>

            <div className="mx-auto mt-8 max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
                <PlansFilterBar
                    search={search}
                    onSearchChange={setSearch}
                    duration={duration}
                    onDurationChange={setDuration}
                    sortBy={sortBy}
                    onSortByChange={setSortBy}
                    resultsCount={filteredPlans.length}
                />

                {isLoading ? (
                    <PlansGridSkeleton/>
                ) : isError ? (
                    <div
                        className="flex flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/80 p-10 text-center">
                        <div
                            className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                            <AlertCircle className="size-6"/>
                        </div>
                        <h2 className="mt-4 text-base font-black text-foreground">
                            خطا در بارگذاری لیست پلن‌ها
                        </h2>
                        <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                            ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.
                        </p>
                        <Button
                            onClick={() => void refetch()}
                            className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            <RefreshCw className="size-3.5"/>
                            <span>تلاش مجدد</span>
                        </Button>
                    </div>
                ) : filteredPlans.length === 0 ? (
                    <div
                        className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/55 px-4 py-16 text-center">
                        <Layers className="size-10 text-muted-foreground/60"/>
                        <h2 className="mt-4 text-base font-black text-foreground">
                            پلنی با این مشخصات پیدا نشد
                        </h2>
                        <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                            عبارت جستجو یا فیلتر مدت زمان دوره را تغییر دهید تا پلن‌های موجود
                            نمایش داده شوند.
                        </p>
                        {(search || duration !== 'ALL') && (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearch('');
                                    setDuration('ALL');
                                }}
                                className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                            >
                                پاک کردن فیلترها
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredPlans.map((plan) => (
                            <PlanCard key={plan.id} plan={plan}/>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}