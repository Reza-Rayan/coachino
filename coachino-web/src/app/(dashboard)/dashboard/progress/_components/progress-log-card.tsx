'use client';

import {
    Calendar,
    CheckCircle2,
    Dumbbell,
    ExternalLink,
    Loader2,
    MessageSquare,
    MinusCircle,
    Scale,
    Trash2,
    Utensils,
    XCircle,
} from 'lucide-react';
import type { ProgressLogItem } from '@/types/progress-log.types';

interface ProgressLogCardProps {
    log: ProgressLogItem;
    isDeleting?: boolean;
    onDelete: (id: string) => void;
}

function formatPersianDate(isoDate?: string): string {
    if (!isoDate) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return isoDate;
    }
}

export function ProgressLogCard({
                                    log,
                                    isDeleting,
                                    onDelete,
                                }: ProgressLogCardProps) {
    const isWorkout = log.program?.type === 'WORKOUT';

    const statusBadge =
        log.status === 'COMPLETED'
            ? {
                label: 'تکمیل کامل',
                icon: CheckCircle2,
                className:
                    'border-emerald-500/30 bg-emerald-500/12 text-emerald-500',
            }
            : log.status === 'PARTIAL'
                ? {
                    label: 'انجام ناقص',
                    icon: MinusCircle,
                    className: 'border-amber-500/30 bg-amber-500/12 text-amber-500',
                }
                : {
                    label: 'انجام نشده',
                    icon: XCircle,
                    className:
                        'border-destructive/30 bg-destructive/12 text-destructive',
                };

    const StatusIcon = statusBadge.icon;

    return (
        <article className="rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs transition-colors hover:border-primary/40">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                    <div
                        className={`mt-0.5 flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                            isWorkout
                                ? 'bg-primary/12 text-primary'
                                : 'bg-secondary/15 text-secondary'
                        }`}
                    >
                        {isWorkout ? (
                            <Dumbbell className="size-5" />
                        ) : (
                            <Utensils className="size-5" />
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-black text-foreground">
                                {log.program?.title || 'برنامه اختصاصی'} — روز {log.dayNumber}
                            </h3>

                            <span
                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${statusBadge.className}`}
                            >
                <StatusIcon className="size-3" />
                <span>{statusBadge.label}</span>
              </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Calendar className="size-3.5 text-primary" />
                <span>{formatPersianDate(log.logDate)}</span>
              </span>

                            {log.weightKg !== null && log.weightKg !== undefined && (
                                <span className="inline-flex items-center gap-1 font-bold text-foreground">
                  <Scale className="size-3.5 text-secondary" />
                  <span>وزن ثبت‌شده: {log.weightKg} کیلوگرم</span>
                </span>
                            )}
                        </div>

                        {log.clientNote && (
                            <p className="mt-2 flex items-start gap-1.5 rounded-2xl border border-border/65 bg-background/60 px-3.5 py-2.5 text-xs leading-relaxed text-foreground/90">
                                <MessageSquare className="mt-0.5 size-3.5 shrink-0 text-primary" />
                                <span>{log.clientNote}</span>
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-start">
                    {log.photoUrl && (
                        <a
                            href={log.photoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="group relative block size-14 shrink-0 overflow-hidden rounded-2xl border border-border/80 bg-background"
                            title="مشاهده تصویر پیشرفت"
                        >
                            <img
                                src={log.photoUrl}
                                alt="تصویر پیشرفت"
                                className="size-full object-cover transition-transform group-hover:scale-105"
                            />
                            <span className="absolute bottom-1 left-1 rounded-md bg-black/70 p-0.5 text-white">
                <ExternalLink className="size-3" />
              </span>
                        </a>
                    )}

                    <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => onDelete(log.id)}
                        aria-label="حذف گزارش"
                        title="حذف گزارش"
                        className="rounded-xl border border-border/75 bg-background/70 p-2.5 text-muted-foreground transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                    >
                        {isDeleting ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Trash2 className="size-4" />
                        )}
                    </button>
                </div>
            </div>
        </article>
    );
}