'use client';

import {Crown, Sparkles, UserPlus, Users} from 'lucide-react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import type {CoachingCapacitySummary} from '@/types/coaching.types';

interface CoachClientsHeaderProps {
    capacity?: CoachingCapacitySummary;
    totalClients: number;
    onOpenAddModal: () => void;
}

export function CoachClientsHeader({
                                       capacity,
                                       totalClients,
                                       onOpenAddModal,
                                   }: CoachClientsHeaderProps) {
    const activeCount = capacity?.activeClientsCount ?? totalClients;
    const maxClients = capacity?.maxClients ?? 0;
    const hasLimit = maxClients > 0;
    const isFull = hasLimit && activeCount >= maxClients;
    const usagePercent = hasLimit
        ? Math.min(100, Math.round((activeCount / maxClients) * 100))
        : 0;

    return (
        <section
            className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-gradient-to-bl from-primary/14 via-card to-card p-6 shadow-sm sm:p-8">
            <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-primary/10 blur-3xl"/>

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2.5 text-start">
                    <div
                        className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-extrabold text-primary">
                        <Users className="size-3.5"/>
                        <span>مدیریت شاگردان و ورزشکاران</span>
                    </div>

                    <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
                        شاگردان من و وضعیت دوره‌های فعال
                    </h1>

                    <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        شاگردان جدید را با شماره موبایل اضافه کنید، پرونده ارزیابی بدنی و
                        تصاویر پیشرفت آن‌ها را بررسی کنید و دوره‌های مربیگری را تمدید نمایید.
                    </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button
                        onClick={onOpenAddModal}
                        disabled={isFull}
                        className="h-11 rounded-2xl px-5 text-xs font-black shadow-md shadow-primary/20"
                    >
                        <UserPlus className="size-4"/>
                        <span>افزودن شاگرد جدید</span>
                    </Button>
                </div>
            </div>

            {hasLimit && (
                <div
                    className="relative mt-6 rounded-2xl border border-border/75 bg-background/70 p-4 backdrop-blur-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 font-bold text-foreground">
                            <Crown className="size-4 text-amber-500"/>
                            <span>
                ظرفیت فعال پلن ({capacity?.subscriptionTier ?? 'FREE'}):
              </span>
                            <span className="font-black text-primary">
                {activeCount} از {maxClients} شاگرد
              </span>
                        </div>

                        {isFull ? (
                            <Link
                                href="/coach/subscription"
                                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-3 py-1 text-[11px] font-extrabold text-amber-500 transition-colors hover:bg-amber-500/25"
                            >
                                <Sparkles className="size-3.5"/>
                                <span>تکمیل ظرفیت — ارتقای اشتراک</span>
                            </Link>
                        ) : (
                            <span className="text-[11px] font-semibold text-muted-foreground">
                {Math.max(0, maxClients - activeCount)} جایگاه خالی باقی‌مانده
              </span>
                        )}
                    </div>

                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${
                                isFull
                                    ? 'bg-destructive'
                                    : usagePercent >= 80
                                        ? 'bg-amber-500'
                                        : 'bg-primary'
                            }`}
                            style={{width: `${usagePercent}%`}}
                        />
                    </div>
                </div>
            )}
        </section>
    );
}