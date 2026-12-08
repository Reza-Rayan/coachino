'use client';

import Link from 'next/link';
import {
    AlertCircle,
    CalendarClock,
    CheckCircle2,
    ClipboardEdit,
    ExternalLink,
    Ruler,
    Scale,
    Target,
    XCircle,
} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {ClientCoachRelationship} from '@/types/coaching.types';

interface ClientSubscriptionCardProps {
    relationship: ClientCoachRelationship;
    onOpenAssessment: (relationship: ClientCoachRelationship) => void;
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

export function ClientSubscriptionCard({
                                           relationship,
                                           onOpenAssessment,
                                       }: ClientSubscriptionCardProps) {
    const coachName = relationship.coach.fullName?.trim() || 'مربی کوچینو';
    const slug = relationship.coach.coachProfile?.slug;
    const brandLogo = relationship.coach.coachProfile?.brandLogoUrl;
    const assessment = relationship.assessment;
    const hasAssessment = Boolean(
        assessment &&
        (assessment.heightCm ||
            assessment.weightKg ||
            assessment.goal ||
            assessment.age),
    );

    const isActive = relationship.status === 'ACTIVE';

    return (
        <article
            className="rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs transition-colors hover:border-primary/40">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div className="flex items-start gap-3.5">
                    {relationship.coach.avatarUrl ? (
                        <img
                            src={relationship.coach.avatarUrl}
                            alt={coachName}
                            className="size-14 shrink-0 rounded-2xl border border-border/80 object-cover"
                        />
                    ) : (
                        <div
                            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-base font-black text-primary">
                            {coachName.slice(0, 2)}
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-black text-foreground">
                                {coachName}
                            </h2>

                            {brandLogo && (
                                <img
                                    src={brandLogo}
                                    alt="لوگوی برند"
                                    className="size-5 rounded-md object-contain"
                                />
                            )}

                            {isActive ? (
                                <span
                                    className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-500">
                  <CheckCircle2 className="size-3"/>
                  <span>دوره فعال</span>
                </span>
                            ) : (
                                <span
                                    className="inline-flex items-center gap-1 rounded-full border border-destructive/30 bg-destructive/12 px-2.5 py-0.5 text-[11px] font-extrabold text-destructive">
                  <XCircle className="size-3"/>
                  <span>منقضی‌شده</span>
                </span>
                            )}
                        </div>

                        {relationship.coach.coachProfile?.bio && (
                            <p className="line-clamp-1 max-w-2xl text-xs text-muted-foreground">
                                {relationship.coach.coachProfile.bio}
                            </p>
                        )}

                        <div
                            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-muted-foreground">
                            {relationship.startDate && (
                                <span>شروع دوره: {formatPersianDate(relationship.startDate)}</span>
                            )}
                            <span className="inline-flex items-center gap-1 text-foreground">
                <CalendarClock className="size-3.5 text-primary"/>
                <span>
                  اعتبار تا: {formatPersianDate(relationship.expiresAt)}
                </span>
              </span>
                            {typeof relationship.daysRemaining === 'number' &&
                                relationship.daysRemaining > 0 && (
                                    <span className="rounded-lg bg-primary/10 px-2 py-0.5 font-extrabold text-primary">
                    {relationship.daysRemaining} روز باقی‌مانده
                  </span>
                                )}
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    {slug && (
                        <Button
                            variant="outline"
                            className="h-10 rounded-xl px-4 text-xs font-bold"
                        >
                            <Link href={`/coaches/${slug}`}>
                                <span>پروفایل مربی</span>
                                <ExternalLink className="size-3.5"/>
                            </Link>
                        </Button>
                    )}

                    <Button
                        type="button"
                        variant={hasAssessment ? 'secondary' : 'default'}
                        onClick={() => onOpenAssessment(relationship)}
                        className="h-10 rounded-xl px-4 text-xs font-black"
                    >
                        <ClipboardEdit className="size-4"/>
                        <span>
              {hasAssessment
                  ? 'مشاهده / ویرایش پرونده بدنی'
                  : 'تکمیل پرونده ارزیابی بدنی'}
            </span>
                    </Button>
                </div>
            </div>

            <div className="mt-5 border-t border-border/65 pt-4">
                {hasAssessment ? (
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-500">
              <CheckCircle2 className="size-3.5"/>
              <span>پرونده ارزیابی ثبت شده</span>
            </span>

                        {assessment?.heightCm && (
                            <span
                                className="inline-flex items-center gap-1 rounded-xl border border-border/75 bg-background/65 px-2.5 py-1 font-semibold text-foreground">
                <Ruler className="size-3.5 text-primary"/>
                <span>قد: {assessment.heightCm} سانتی‌متر</span>
              </span>
                        )}

                        {assessment?.weightKg && (
                            <span
                                className="inline-flex items-center gap-1 rounded-xl border border-border/75 bg-background/65 px-2.5 py-1 font-semibold text-foreground">
                <Scale className="size-3.5 text-secondary"/>
                <span>وزن: {assessment.weightKg} کیلوگرم</span>
              </span>
                        )}

                        {assessment?.goal && (
                            <span
                                className="inline-flex items-center gap-1 rounded-xl border border-border/75 bg-background/65 px-2.5 py-1 font-semibold text-foreground">
                <Target className="size-3.5 text-amber-500"/>
                <span>هدف: {assessment.goal}</span>
              </span>
                        )}
                    </div>
                ) : (
                    <div
                        className="flex items-center gap-2 rounded-2xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5 text-xs font-bold text-amber-500">
                        <AlertCircle className="size-4 shrink-0"/>
                        <span>
              پرونده ارزیابی بدنی برای این مربی هنوز تکمیل نشده است. تکمیل این
              فرم به مربی کمک می‌کند برنامه دقیق‌تری برایتان بنویسد.
            </span>
                    </div>
                )}
            </div>
        </article>
    );
}