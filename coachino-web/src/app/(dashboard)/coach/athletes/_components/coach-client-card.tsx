'use client';

import {
    Activity,
    CalendarClock,
    CalendarPlus,
    FileText,
    Phone,
    TrendingUp,
    UserMinus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { CoachClientRelationship } from '@/types/coaching.types';

interface CoachClientCardProps {
    relationship: CoachClientRelationship;
    onViewDetails: (relationship: CoachClientRelationship) => void;
    onViewProgress: (relationship: CoachClientRelationship) => void;
    onExtend: (relationship: CoachClientRelationship) => void;
    onRemove: (relationship: CoachClientRelationship) => void;
}

function getStatusBadge(status: string, daysRemaining?: number) {
    if (status === 'CANCELLED') {
        return {
            label: 'لغوشده',
            className: 'border-destructive/30 bg-destructive/12 text-destructive',
        };
    }
    if (status === 'EXPIRED' || (daysRemaining !== undefined && daysRemaining <= 0)) {
        return {
            label: 'منقضی‌شده',
            className: 'border-amber-500/30 bg-amber-500/12 text-amber-500',
        };
    }
    if (daysRemaining !== undefined && daysRemaining <= 5) {
        return {
            label: `رو به اتمام (${daysRemaining} روز)`,
            className: 'border-amber-500/30 bg-amber-500/12 text-amber-500',
        };
    }
    return {
        label: 'فعال',
        className: 'border-emerald-500/30 bg-emerald-500/12 text-emerald-500',
    };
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

export function CoachClientCard({
                                    relationship,
                                    onViewDetails,
                                    onViewProgress,
                                    onExtend,
                                    onRemove,
                                }: CoachClientCardProps) {
    const { client, status, expiresAt, daysRemaining, coachNote, assessment } =
        relationship;
    const displayName = client.fullName?.trim() || 'ورزشکار بدون نام';
    const initials = displayName.slice(0, 2);
    const badge = getStatusBadge(status, daysRemaining);
    const hasAssessment = Boolean(
        assessment &&
        (assessment.weightKg ||
            assessment.heightCm ||
            assessment.goal ||
            assessment.progressPhotoUrls?.length),
    );

    return (
        <article className="group flex flex-col justify-between rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs transition-all hover:border-primary/40 hover:shadow-md">
            <div>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        {client.avatarUrl ? (
                            <img
                                src={client.avatarUrl}
                                alt={displayName}
                                className="size-12 rounded-2xl border border-border/80 object-cover"
                            />
                        ) : (
                            <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/12 text-sm font-black text-primary">
                                {initials}
                            </div>
                        )}

                        <div className="space-y-1">
                            <h3 className="text-sm font-black text-foreground">
                                {displayName}
                            </h3>
                            <div
                                dir="ltr"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"
                            >
                                <Phone className="size-3 text-primary" />
                                <span>{client.phone}</span>
                            </div>
                        </div>
                    </div>

                    <span
                        className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-extrabold ${badge.className}`}
                    >
            {badge.label}
          </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-border/65 bg-background/60 p-3 text-xs">
                    <div className="space-y-0.5">
            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <CalendarClock className="size-3.5 text-primary" />
              <span>پایان دوره</span>
            </span>
                        <p className="font-bold text-foreground">
                            {formatPersianDate(expiresAt)}
                        </p>
                    </div>

                    <div className="space-y-0.5">
            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <Activity className="size-3.5 text-secondary" />
              <span>پرونده بدنی</span>
            </span>
                        <p className="font-bold text-foreground">
                            {hasAssessment
                                ? [
                                assessment?.weightKg ? `${assessment.weightKg} کیلوگرم` : null,
                                assessment?.goal ? assessment.goal : null,
                            ]
                                .filter(Boolean)
                                .join(' • ') || 'تکمیل شده'
                                : 'ثبت نشده'}
                        </p>
                    </div>
                </div>

                {coachNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-2xl border border-border/60 bg-muted/35 px-3 py-2.5 text-[11px] leading-relaxed text-muted-foreground">
                        <FileText className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <p className="line-clamp-2">{coachNote}</p>
                    </div>
                )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/65 pt-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => onViewDetails(relationship)}
                    className="h-9 flex-1 rounded-xl px-3 text-xs font-bold"
                >
                    <Activity className="size-3.5" />
                    <span>پرونده و ارزیابی</span>
                </Button>

                <Button
                    type="button"
                    variant="outline"
                    onClick={() => onViewProgress(relationship)}
                    className="h-9 flex-1 rounded-xl px-3 text-xs font-bold"
                >
                    <TrendingUp className="size-3.5 text-primary" />
                    <span>گزارش پیشرفت</span>
                </Button>

                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => onExtend(relationship)}
                    className="h-9 rounded-xl px-3 text-xs font-bold"
                    title="تمدید دوره مربیگری"
                >
                    <CalendarPlus className="size-3.5" />
                    <span>تمدید</span>
                </Button>

                {status !== 'CANCELLED' && (
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => onRemove(relationship)}
                        className="h-9 rounded-xl px-2.5 text-destructive hover:bg-destructive/12 hover:text-destructive"
                        title="لغو همکاری و آزادسازی ظرفیت"
                    >
                        <UserMinus className="size-4" />
                    </Button>
                )}
            </div>
        </article>
    );
}