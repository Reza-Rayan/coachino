'use client';

import Link from 'next/link';
import {ArrowUpLeft, CheckCircle2, MinusCircle, TrendingUp, XCircle,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {ClientDashboardProgressSummary} from '@/types/dashboard.types';

interface ClientProgressOverviewCardProps {
    progress?: ClientDashboardProgressSummary;
}

function formatShortDate(isoDate: string): string {
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            month: 'short',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return isoDate;
    }
}

export function ClientProgressOverviewCard({
                                               progress,
                                           }: ClientProgressOverviewCardProps) {
    const adherence = Math.min(100, Math.max(0, progress?.adherenceRate ?? 0));
    const weightHistory = progress?.weightHistory ?? [];
    const minWeight =
        weightHistory.length > 0
            ? Math.min(...weightHistory.map((p) => p.weight))
            : 0;
    const maxWeight =
        weightHistory.length > 0
            ? Math.max(...weightHistory.map((p) => p.weight))
            : 0;

    return (
        <article
            className="flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs">
            <div className="space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-border/65 pb-4">
                    <div className="flex items-center gap-2.5">
                        <div
                            className="flex size-10 items-center justify-center rounded-2xl bg-emerald-500/12 text-emerald-500">
                            <TrendingUp className="size-5"/>
                        </div>
                        <div>
                            <h2 className="text-sm font-black text-foreground sm:text-base">
                                خلاصه پیشرفت و پایبندی
                            </h2>
                            <p className="text-[11px] text-muted-foreground">
                                وضعیت اجرای برنامه‌ها و روند تغییر وزن
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/dashboard/progress"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                    >
                        <span>جزئیات کامل</span>
                        <ArrowUpLeft className="size-3.5"/>
                    </Link>
                </div>

                <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                    <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-muted-foreground">میزان پایبندی کل</span>
                        <span className="text-base font-black text-primary">
              {adherence}٪
            </span>
                    </div>
                    <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{width: `${adherence}%`}}
                        />
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
                        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/8 p-2">
                            <div className="flex items-center justify-center gap-1 font-bold text-emerald-500">
                                <CheckCircle2 className="size-3"/>
                                <span>تکمیل</span>
                            </div>
                            <p className="mt-1 text-sm font-black text-foreground">
                                {progress?.completedCount ?? 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-amber-500/20 bg-amber-500/8 p-2">
                            <div className="flex items-center justify-center gap-1 font-bold text-amber-500">
                                <MinusCircle className="size-3"/>
                                <span>ناقص</span>
                            </div>
                            <p className="mt-1 text-sm font-black text-foreground">
                                {progress?.partialCount ?? 0}
                            </p>
                        </div>

                        <div className="rounded-xl border border-destructive/20 bg-destructive/8 p-2">
                            <div className="flex items-center justify-center gap-1 font-bold text-destructive">
                                <XCircle className="size-3"/>
                                <span>انجام‌نشده</span>
                            </div>
                            <p className="mt-1 text-sm font-black text-foreground">
                                {progress?.skippedCount ?? 0}
                            </p>
                        </div>
                    </div>
                </div>

                {weightHistory.length > 0 ? (
                    <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
            <span className="text-xs font-bold text-foreground">
              نمودار روند تغییر وزن
            </span>
                        <div className="mt-3 flex h-28 items-end gap-2 overflow-x-auto pb-1">
                            {weightHistory.map((item, index) => {
                                const spread = Math.max(1, maxWeight - minWeight);
                                const heightPercent =
                                    maxWeight === minWeight
                                        ? 65
                                        : Math.round(
                                            25 + ((item.weight - minWeight) / spread) * 75,
                                        );

                                return (
                                    <div
                                        key={`${item.date}-${index}`}
                                        className="flex min-w-12 flex-1 flex-col items-center gap-1"
                                    >
                    <span className="text-[10px] font-extrabold text-foreground">
                      {item.weight}
                    </span>
                                        <div
                                            className="flex h-16 w-full items-end justify-center rounded-lg bg-muted/40 p-1">
                                            <div
                                                className="w-full max-w-6 rounded-md bg-primary/85"
                                                style={{height: `${heightPercent}%`}}
                                            />
                                        </div>
                                        <span className="text-[9px] text-muted-foreground">
                      {formatShortDate(item.date)}
                    </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-border/80 bg-background/50 p-5 text-center">
                        <p className="text-xs font-bold text-foreground">
                            هنوز وزنی در گزارش‌های پیشرفت ثبت نشده است
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                            با ثبت وزن در گزارش‌های روزانه، نمودار تغییرات شما اینجا ترسیم
                            می‌شود.
                        </p>
                        <Button
                            size="sm"
                            variant="outline"
                            className="mt-3 h-8 rounded-xl px-3.5 text-[11px] font-bold"
                        >
                            <Link href="/dashboard/progress">ثبت اولین گزارش پیشرفت</Link>
                        </Button>
                    </div>
                )}
            </div>
        </article>
    );
}