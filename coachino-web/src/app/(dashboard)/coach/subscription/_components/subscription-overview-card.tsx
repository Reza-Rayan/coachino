'use client';

import {CalendarCheck, Crown, ShieldCheck, Users} from 'lucide-react';
import type {MySubscriptionsResponse} from '@/types/subscription.types';

interface SubscriptionOverviewCardProps {
    data?: MySubscriptionsResponse;
}

function formatPersianDate(isoDate?: string | null): string {
    if (!isoDate) return 'نامحدود / رایگان';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return '—';
    }
}

export function SubscriptionOverviewCard({
                                             data,
                                         }: SubscriptionOverviewCardProps) {
    const activeSub = data?.activeSubscription;
    const capacity = data?.capacity;
    const planName = activeSub?.plan?.name ?? 'پلن پایه (رایگان)';
    const activeClients = capacity?.activeClientsCount ?? 0;
    const maxClients = capacity?.maxClients ?? activeSub?.plan?.maxClients ?? 0;
    const usagePercent =
        maxClients > 0
            ? Math.min(100, Math.round((activeClients / maxClients) * 100))
            : 0;

    return (
        <section
            className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-gradient-to-bl from-primary/14 via-card to-card p-6 shadow-sm sm:p-8">
            <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-primary/10 blur-3xl"/>

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2.5 text-start">
                    <div
                        className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-extrabold text-primary">
                        <Crown className="size-3.5"/>
                        <span>اشتراک و ارتقای ظرفیت پنل مربی</span>
                    </div>

                    <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
                        مدیریت اشتراک پلتفرم کوچینو
                    </h1>

                    <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        برای افزایش سقف مجاز شاگردان فعال و دسترسی به امکانات حرفه‌ای پنل،
                        پلن مناسب خود را انتخاب کرده و رسید پرداخت را ثبت نمایید.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:min-w-96">
                    <div
                        className="rounded-2xl border border-border/75 bg-background/75 p-4 text-start backdrop-blur-xs">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary"/>
              <span>پلن فعال فعلی</span>
            </span>
                        <p className="mt-1.5 text-sm font-black text-foreground">
                            {planName}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                            <CalendarCheck className="size-3 text-emerald-500"/>
                            <span>اعتبار تا: {formatPersianDate(activeSub?.endDate)}</span>
                        </p>
                    </div>

                    <div
                        className="rounded-2xl border border-border/75 bg-background/75 p-4 text-start backdrop-blur-xs">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
              <Users className="size-3.5 text-secondary"/>
              <span>ظرفیت شاگردان</span>
            </span>
                        <p className="mt-1.5 text-sm font-black text-foreground">
                            {maxClients > 0
                                ? `${activeClients} از ${maxClients} شاگرد`
                                : `${activeClients} شاگرد فعال`}
                        </p>

                        {maxClients > 0 && (
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-primary transition-all duration-500"
                                    style={{width: `${usagePercent}%`}}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}