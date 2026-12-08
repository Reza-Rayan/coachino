'use client';

import Link from 'next/link';
import {AlertCircle, ArrowUpLeft, CalendarClock, CheckCircle2, ExternalLink, ShieldCheck, Users,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {ClientDashboardActiveCoach} from '@/types/dashboard.types';

interface ClientActiveCoachesCardProps {
    coaches: ClientDashboardActiveCoach[];
}

function formatPersianDate(isoDate?: string | null): string {
    if (!isoDate) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return '—';
    }
}

export function ClientActiveCoachesCard({
                                            coaches,
                                        }: ClientActiveCoachesCardProps) {
    return (
        <article
            className="flex h-full flex-col justify-between rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs">
            <div>
                <div className="flex items-center justify-between gap-3 border-b border-border/65 pb-4">
                    <div className="flex items-center gap-2.5">
                        <div
                            className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                            <ShieldCheck className="size-5"/>
                        </div>
                        <div>
                            <h2 className="text-sm font-black text-foreground sm:text-base">
                                مربیان فعال من
                            </h2>
                            <p className="text-[11px] text-muted-foreground">
                                وضعیت دوره‌های مربیگری و پرونده ارزیابی بدنی
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/dashboard/coaches"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                    >
                        <span>مدیریت مربیان</span>
                        <ArrowUpLeft className="size-3.5"/>
                    </Link>
                </div>

                {coaches.length === 0 ? (
                    <div
                        className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-background/50 p-7 text-center">
                        <Users className="size-8 text-muted-foreground"/>
                        <p className="mt-3 text-xs font-bold text-foreground">
                            هنوز مربی فعالی ندارید
                        </p>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                            پس از ثبت شماره شما توسط مربی، پروفایل و دوره‌تان در این بخش نمایش
                            داده می‌شود.
                        </p>
                    </div>
                ) : (
                    <div className="mt-4 space-y-3">
                        {coaches.map((item) => {
                            const coachName =
                                item.coach.fullName?.trim() || 'مربی کوچینو';

                            return (
                                <div
                                    key={item.relationshipId}
                                    className="rounded-2xl border border-border/75 bg-background/60 p-4 transition-colors hover:border-primary/40"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            {item.coach.avatarUrl ? (
                                                <img
                                                    src={item.coach.avatarUrl}
                                                    alt={coachName}
                                                    className="size-12 rounded-2xl border border-border/80 object-cover"
                                                />
                                            ) : (
                                                <div
                                                    className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-sm font-black text-primary">
                                                    {coachName.slice(0, 2)}
                                                </div>
                                            )}

                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="text-sm font-black text-foreground">
                                                        {coachName}
                                                    </h3>
                                                    {item.coach.brandLogoUrl && (
                                                        <img
                                                            src={item.coach.brandLogoUrl}
                                                            alt="لوگوی برند"
                                                            className="size-5 rounded-md object-contain"
                                                        />
                                                    )}
                                                </div>

                                                <div
                                                    className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                                    <CalendarClock className="size-3.5 text-primary"/>
                                                    <span>
                            اعتبار دوره تا: {formatPersianDate(item.expiresAt)}
                          </span>
                                                </div>
                                            </div>
                                        </div>

                                        {item.hasAssessment ? (
                                            <span
                                                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-extrabold text-emerald-500">
                        <CheckCircle2 className="size-3"/>
                        <span>ارزیابی تکمیل است</span>
                      </span>
                                        ) : (
                                            <span
                                                className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-1 text-[11px] font-extrabold text-amber-500">
                        <AlertCircle className="size-3"/>
                        <span>نیاز به ثبت ارزیابی</span>
                      </span>
                                        )}
                                    </div>

                                    <div
                                        className="mt-3.5 flex flex-wrap items-center justify-end gap-2 border-t border-border/60 pt-3">
                                        {item.coach.slug && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 rounded-xl px-3 text-[11px] font-bold"
                                            >
                                                <Link href={`/coaches/${item.coach.slug}`} className={"flex items-center gap-1"}>
                                                    <span>پروفایل عمومی مربی</span>
                                                    <ExternalLink className="size-3"/>
                                                </Link>
                                            </Button>
                                        )}

                                        <Button
                                            variant={item.hasAssessment ? 'outline' : 'default'}
                                            size="sm"
                                            className="h-8 rounded-xl px-3 text-[11px] font-bold"
                                        >
                                            <Link href="/dashboard/subscriptions">
                        <span>
                          {item.hasAssessment
                              ? 'ویرایش اطلاعات بدنی'
                              : 'تکمیل پرونده ارزیابی'}
                        </span>
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </article>
    );
}