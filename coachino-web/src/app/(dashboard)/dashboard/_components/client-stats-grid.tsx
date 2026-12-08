'use client';

import {CheckCircle2, Dumbbell, Scale, UserCheck, Utensils,} from 'lucide-react';
import type {ClientDashboardProgramsSummary, ClientDashboardProgressSummary,} from '@/types/dashboard.types';

interface ClientStatsGridProps {
    activeCoachesCount: number;
    programsSummary?: ClientDashboardProgramsSummary;
    progressSummary?: ClientDashboardProgressSummary;
}

export function ClientStatsGrid({
                                    activeCoachesCount,
                                    programsSummary,
                                    progressSummary,
                                }: ClientStatsGridProps) {
    const cards = [
        {
            title: 'مربیان فعال',
            value: `${activeCoachesCount} مربی`,
            subtitle: 'دوره‌های مربیگری در جریان',
            icon: UserCheck,
            iconClass: 'bg-primary/12 text-primary',
        },
        {
            title: 'برنامه‌های فعال',
            value: `${(programsSummary?.activeWorkoutCount ?? 0) + (programsSummary?.activeDietCount ?? 0)} برنامه`,
            subtitle: `${programsSummary?.activeWorkoutCount ?? 0} تمرینی • ${programsSummary?.activeDietCount ?? 0} تغذیه`,
            icon: Dumbbell,
            iconClass: 'bg-secondary/15 text-secondary',
            secondaryIcon: Utensils,
        },
        {
            title: 'درصد پایبندی',
            value: `${progressSummary?.adherenceRate ?? 0}٪`,
            subtitle: `${progressSummary?.completedCount ?? 0} تکمیل از ${progressSummary?.totalLogs ?? 0} گزارش`,
            icon: CheckCircle2,
            iconClass: 'bg-emerald-500/12 text-emerald-500',
        },
        {
            title: 'آخرین وزن ثبت‌شده',
            value:
                progressSummary?.latestWeight !== null &&
                progressSummary?.latestWeight !== undefined
                    ? `${progressSummary.latestWeight} kg`
                    : 'ثبت نشده',
            subtitle: 'ثبت‌شده در گزارش‌های پیشرفت',
            icon: Scale,
            iconClass: 'bg-amber-500/12 text-amber-500',
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <article
                        key={card.title}
                        className="rounded-2xl border border-border/80 bg-card/90 p-5 text-start shadow-xs transition-colors hover:border-primary/35"
                    >
                        <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground">
                {card.title}
              </span>
                            <div
                                className={`flex size-10 items-center justify-center rounded-xl ${card.iconClass}`}
                            >
                                <Icon className="size-5"/>
                            </div>
                        </div>

                        <p className="mt-3 text-2xl font-black text-foreground">
                            {card.value}
                        </p>
                        <p className="mt-1 text-[11px] font-medium text-muted-foreground">
                            {card.subtitle}
                        </p>
                    </article>
                );
            })}
        </section>
    );
}