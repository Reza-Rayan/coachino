'use client';

import Link from 'next/link';
import {Activity, AlertTriangle, ClipboardCheck, RefreshCw, Sparkles,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useAuthStore} from '@/stores/auth.store';
import type {ClientDashboardActiveCoach} from '@/types/dashboard.types';

interface ClientWelcomeBannerProps {
    activeCoaches: ClientDashboardActiveCoach[];
    adherenceRate?: number;
    isFetching: boolean;
    onRefresh: () => void;
}

export function ClientWelcomeBanner({
                                        activeCoaches,
                                        adherenceRate = 0,
                                        isFetching,
                                        onRefresh,
                                    }: ClientWelcomeBannerProps) {
    const user = useAuthStore((s) => s.user);
    const displayName = user?.fullName?.trim() || 'ورزشکار عزیز';
    const pendingAssessments = activeCoaches.filter((c) => !c.hasAssessment);

    return (
        <section
            className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:p-7">
            <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-primary/10 blur-3xl"/>

            <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="space-y-2.5">
                    <div
                        className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-extrabold text-primary">
                        <Sparkles className="size-3.5"/>
                        <span>پنل اختصاصی ورزشکار کوچینو</span>
                    </div>

                    <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
                        سلام {displayName} 👋
                    </h1>

                    <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {activeCoaches.length > 0
                            ? `شما در حال حاضر ${activeCoaches.length} مربی فعال دارید و میانگین پایبندی شما به برنامه‌ها ${adherenceRate}٪ است.`
                            : 'هنوز مربی فعالی برای شما ثبت نشده است. می‌توانید مربیان کوچینو را بررسی کنید یا شماره خود را به مربی بدهید.'}
                    </p>

                    {pendingAssessments.length > 0 && (
                        <div
                            className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-500">
                            <AlertTriangle className="size-4 shrink-0"/>
                            <span>
                پرونده ارزیابی بدنی شما برای {pendingAssessments.length} مربی
                هنوز تکمیل نشده است.
              </span>
                            <Link
                                href="/dashboard/coaches"
                                className="underline underline-offset-4 hover:opacity-80"
                            >
                                تکمیل پرونده
                            </Link>
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onRefresh}
                        disabled={isFetching}
                        className="h-10 rounded-xl px-4 text-xs font-bold"
                    >
                        <RefreshCw
                            className={`size-3.5 ${isFetching ? 'animate-spin' : ''}`}
                        />
                        <span>به‌روزرسانی</span>
                    </Button>

                    <Button className="h-10 rounded-xl px-4 text-xs font-black">
                        <Link href="/dashboard/progress" className={"flex items-center gap-1"}>
                            <ClipboardCheck className="size-4"/>
                            <span>ثبت گزارش روزانه</span>
                        </Link>
                    </Button>

                    <Button variant="secondary"
                            className="h-10 rounded-xl px-4 text-xs font-bold"
                    >
                        <Link href="/dashboard/programs" className={"flex items-center gap-1"}>
                            <Activity className="size-4"/>
                            <span>برنامه‌های من</span>
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}