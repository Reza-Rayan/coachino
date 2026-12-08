'use client';

import {useState} from 'react';
import {AlertCircle, Dumbbell, FolderKanban, RefreshCw, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useMyPrograms} from '@/hooks/programs';
import {ClientProgramOverviewCard} from './_components/client-program-overview-card';

type ProgramFilter = 'ALL' | 'WORKOUT' | 'DIET';

export default function ClientAllProgramsPage() {
    const {data, isLoading, isError, refetch} = useMyPrograms();
    const [filter, setFilter] = useState<ProgramFilter>('ALL');

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-24 animate-pulse rounded-3xl border border-border/60 bg-card/60"/>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="h-56 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
                    <div className="h-56 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div
                className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/75 p-8 text-center">
                <div
                    className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                    <AlertCircle className="size-6"/>
                </div>
                <h2 className="mt-4 text-base font-black text-foreground">
                    خطا در دریافت برنامه‌ها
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
        );
    }

    const allPrograms = data ?? [];
    const workoutsCount = allPrograms.filter((p) => p.type === 'WORKOUT').length;
    const dietsCount = allPrograms.filter((p) => p.type === 'DIET').length;

    const filteredPrograms =
        filter === 'ALL'
            ? allPrograms
            : allPrograms.filter((p) => p.type === filter);

    const filterTabs: Array<{
        key: ProgramFilter;
        label: string;
        count: number;
    }> = [
        {key: 'ALL', label: 'همه برنامه‌ها', count: allPrograms.length},
        {key: 'WORKOUT', label: 'برنامه‌های تمرینی', count: workoutsCount},
        {key: 'DIET', label: 'برنامه‌های تغذیه', count: dietsCount},
    ];

    return (
        <div className="space-y-6">
            <header
                className="flex flex-col justify-between gap-4 rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                        <FolderKanban className="size-6"/>
                    </div>
                    <div>
                        <h1 className="text-lg font-black text-foreground sm:text-xl">
                            همه برنامه‌های من
                        </h1>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            دسترسی سریع به تمام برنامه‌های تمرینی و غذایی فعال شما
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {filterTabs.map((tab) => {
                        const isActive = filter === tab.key;
                        return (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setFilter(tab.key)}
                                className={`rounded-2xl border px-3.5 py-2 text-xs font-extrabold transition-all ${
                                    isActive
                                        ? 'border-primary bg-primary text-primary-foreground'
                                        : 'border-border/75 bg-background/60 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                                }`}
                            >
                                {tab.label} ({tab.count})
                            </button>
                        );
                    })}
                </div>
            </header>

            {filteredPrograms.length === 0 ? (
                <div
                    className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                    <div
                        className="flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                        {filter === 'DIET' ? (
                            <Utensils className="size-7"/>
                        ) : (
                            <Dumbbell className="size-7"/>
                        )}
                    </div>
                    <h3 className="mt-4 text-base font-black text-foreground">
                        برنامه‌ای در این بخش یافت نشد
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                        پس از تنظیم برنامه توسط مربی، کارت‌های مربوطه در اینجا نمایش داده
                        می‌شوند.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {filteredPrograms.map((program) => (
                        <ClientProgramOverviewCard key={program.id} program={program}/>
                    ))}
                </div>
            )}
        </div>
    );
}