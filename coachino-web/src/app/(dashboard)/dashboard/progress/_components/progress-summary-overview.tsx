'use client';

import {Activity, CheckCircle2, Scale, TrendingDown, TrendingUp,} from 'lucide-react';
import type {ProgressSummaryData} from '@/types/progress-log.types';

interface ProgressSummaryOverviewProps {
    summary?: ProgressSummaryData;
}

function formatShortPersianDate(isoDate?: string): string {
    if (!isoDate) return '';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            month: 'short',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return isoDate;
    }
}

export function ProgressSummaryOverview({
                                            summary,
                                        }: ProgressSummaryOverviewProps) {
    const adherence = Math.min(100, Math.max(0, summary?.adherencePercentage ?? 0));
    const latestWeight = summary?.latestWeightKg;
    const weightChange = summary?.weightChangeKg;
    const trend = summary?.weightTrend ?? [];

    const weights = trend.map((p) => p.weightKg).filter((w) => w > 0);
    const minWeight = weights.length > 0 ? Math.min(...weights) : 0;
    const maxWeight = weights.length > 0 ? Math.max(...weights) : 0;
    const range = maxWeight - minWeight || 1;

    return (
        <section className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs">
                    <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">
              درصد پایبندی کل
            </span>
                        <div
                            className="flex size-9 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                            <CheckCircle2 className="size-4"/>
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-black text-foreground">
                        {adherence}٪
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                        {summary?.completedLogsCount ?? 0} تکمیل از{' '}
                        {summary?.totalLogsCount ?? 0} گزارش ثبت‌شده
                    </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs">
                    <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">
              آخرین وزن ثبت‌شده
            </span>
                        <div className="flex size-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
                            <Scale className="size-4"/>
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-black text-foreground">
                        {latestWeight !== null && latestWeight !== undefined
                            ? `${latestWeight} کیلوگرم`
                            : 'ثبت نشده'}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                        وزن شروع:{' '}
                        {summary?.startWeightKg !== null &&
                        summary?.startWeightKg !== undefined
                            ? `${summary.startWeightKg} کیلوگرم`
                            : '—'}
                    </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs">
                    <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">
              تغییر وزن دوره
            </span>
                        <div
                            className="flex size-9 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                            {weightChange !== null &&
                            weightChange !== undefined &&
                            weightChange < 0 ? (
                                <TrendingDown className="size-4 text-emerald-500"/>
                            ) : (
                                <TrendingUp className="size-4 text-secondary"/>
                            )}
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-black text-foreground" dir="ltr">
                        {weightChange !== null && weightChange !== undefined
                            ? `${weightChange > 0 ? `+${weightChange}` : weightChange} kg`
                            : '—'}
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                        نسبت به اولین وزن ثبت‌شده
                    </p>
                </div>

                <div className="rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs">
                    <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">
              تعداد کل گزارش‌ها
            </span>
                        <div
                            className="flex size-9 items-center justify-center rounded-xl bg-amber-500/12 text-amber-500">
                            <Activity className="size-4"/>
                        </div>
                    </div>
                    <p className="mt-3 text-2xl font-black text-foreground">
                        {summary?.totalLogsCount ?? 0} گزارش
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                        مجموع گزارش‌های تمرین و تغذیه
                    </p>
                </div>
            </div>

            {trend.length > 0 && (
                <div className="rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs">
                    <div className="flex items-center justify-between border-b border-border/65 pb-3.5">
                        <div>
                            <h2 className="text-sm font-black text-foreground">
                                نمودار روند تغییرات وزن
                            </h2>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                                روند ثبت وزن در گزارش‌های اخیر شما
                            </p>
                        </div>
                        <span className="rounded-xl bg-primary/10 px-3 py-1 text-[11px] font-extrabold text-primary">
              {trend.length} رکورد وزن
            </span>
                    </div>

                    <div className="mt-5 flex h-44 items-end gap-3 overflow-x-auto pt-6 pb-1">
                        {trend.slice(-12).map((point, idx) => {
                            const normalizedPercent =
                                weights.length === 1
                                    ? 65
                                    : Math.round(((point.weightKg - minWeight) / range) * 65 + 25);

                            return (
                                <div
                                    key={`${point.date}-${idx}`}
                                    className="flex min-w-14 flex-1 flex-col items-center gap-2"
                                >
                  <span className="text-[11px] font-black text-foreground">
                    {point.weightKg}
                  </span>
                                    <div
                                        className="flex h-28 w-full max-w-10 items-end justify-center rounded-xl bg-muted/40 p-1">
                                        <div
                                            style={{height: `${normalizedPercent}%`}}
                                            className="w-full rounded-lg bg-primary transition-all"
                                        />
                                    </div>
                                    <span className="text-[10px] font-semibold text-muted-foreground">
                    {formatShortPersianDate(point.date)}
                  </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}