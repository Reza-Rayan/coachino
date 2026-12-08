'use client';

import Link from 'next/link';
import {ArrowLeft, CalendarClock, Crown, RefreshCw, ShieldAlert, Sparkles, Users,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {CoachPlatformSubscription} from '@/types/dashboard.types';
import {cn} from '@/lib/utils';

interface CoachSubscriptionCardProps {
    subscription?: CoachPlatformSubscription;
    isFetching: boolean;
    onRefresh: () => void;
}

function formatPersianDate(dateStr?: string | null): string {
    if (!dateStr) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(new Date(dateStr));
    } catch {
        return '—';
    }
}

export function CoachSubscriptionCard({
                                          subscription,
                                          isFetching,
                                          onRefresh,
                                      }: CoachSubscriptionCardProps) {
    const hasSub = Boolean(subscription?.hasActiveSubscription);
    const activeCount = subscription?.activeClientsCount ?? 0;
    const maxClients = subscription?.maxClients ?? 0;
    const remaining = subscription?.remainingCapacity ?? 0;
    const usagePercent =
        maxClients > 0 ? Math.min(100, Math.round((activeCount / maxClients) * 100)) : 0;

    return (
        <section
            className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-gradient-to-bl from-card/95 via-card/85 to-primary/[0.07] p-6 shadow-xl shadow-black/10 sm:p-8">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -end-24 size-72 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="space-y-3 lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2">
            <span
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/12 px-3 py-1 text-[11px] font-bold text-primary">
              <Sparkles className="size-3.5"/>
              مرکز فرماندهی مربی
            </span>

                        {hasSub ? (
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full border border-secondary/35 bg-secondary/12 px-3 py-1 text-[11px] font-bold text-secondary">
                <Crown className="size-3.5"/>
                                {subscription?.planTitle || 'اشتراک فعال'}
              </span>
                        ) : (
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full border border-destructive/35 bg-destructive/12 px-3 py-1 text-[11px] font-bold text-destructive">
                <ShieldAlert className="size-3.5"/>
                بدون اشتراک فعال
              </span>
                        )}
                    </div>

                    <h2 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
                        مدیریت شاگردان، برنامه‌ها و ظرفیت مربیگری
                    </h2>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-4 text-primary"/>
              <span>
                اعتبار اشتراک تا:{' '}
                  <strong className="font-bold text-foreground">
                  {formatPersianDate(subscription?.expiresAt)}
                </strong>
              </span>
            </span>

                        <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-secondary"/>
              <span>
                ظرفیت باقی‌مانده:{' '}
                  <strong className="font-bold text-foreground">
                  {new Intl.NumberFormat('fa-IR').format(remaining)} شاگرد
                </strong>
              </span>
            </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <Button
                            size="lg"
                            className="group h-11 rounded-2xl px-5 text-xs font-bold shadow-lg shadow-primary/20"
                            render={<Link href="/coach/athletes"/>}
                        >
                            <Users className="size-4"/>
                            <span>مدیریت شاگردان</span>
                            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                        </Button>

                        <button
                            type="button"
                            onClick={onRefresh}
                            disabled={isFetching}
                            title="به‌روزرسانی اطلاعات"
                            className="flex size-11 items-center justify-center rounded-2xl border border-border/80 bg-background/80 text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary disabled:opacity-50"
                        >
                            <RefreshCw
                                className={cn('size-4', isFetching && 'animate-spin')}
                            />
                        </button>
                    </div>
                </div>

                <div
                    className="rounded-2xl border border-border/75 bg-background/70 p-5 backdrop-blur-md lg:col-span-5">
                    <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-muted-foreground">
              ظرفیت شاگردان فعال
            </span>
                        <span
                            className="rounded-lg bg-primary/15 px-2.5 py-1 font-mono text-xs font-black text-primary">
              {new Intl.NumberFormat('fa-IR').format(activeCount)} /{' '}
                            {new Intl.NumberFormat('fa-IR').format(maxClients)}
            </span>
                    </div>

                    <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                            style={{width: `${usagePercent}%`}}
                            className="h-full rounded-full bg-gradient-to-l from-primary to-emerald-400 transition-all duration-500"
                        />
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{new Intl.NumberFormat('fa-IR').format(usagePercent)}٪ تکمیل شده</span>
                        <span>
              {new Intl.NumberFormat('fa-IR').format(remaining)} جای خالی
            </span>
                    </div>
                </div>
            </div>
        </section>
    );
}