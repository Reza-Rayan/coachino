'use client';

import {
    Activity,
    AlertCircle,
    Calendar,
    CheckCircle2,
    ExternalLink,
    MinusCircle,
    RefreshCw,
    Scale,
    TrendingDown,
    TrendingUp,
    X,
    XCircle,
} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useClientProgressLogs} from '@/hooks/progress-logs';
import type {ProgressLogItem} from '@/types/progress-log.types';

interface ClientProgressModalProps {
    client: {
        id: string;
        fullName: string | null;
        phone: string;
    } | null;
    onClose: () => void;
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
        return isoDate;
    }
}

function getLogStatusMeta(status: string) {
    switch (status) {
        case 'COMPLETED':
            return {
                label: 'تکمیل کامل',
                icon: CheckCircle2,
                className: 'border-emerald-500/30 bg-emerald-500/12 text-emerald-500',
            };
        case 'PARTIAL':
            return {
                label: 'انجام ناقص',
                icon: MinusCircle,
                className: 'border-amber-500/30 bg-amber-500/12 text-amber-500',
            };
        case 'SKIPPED':
            return {
                label: 'انجام نشده',
                icon: XCircle,
                className: 'border-destructive/30 bg-destructive/12 text-destructive',
            };
        default:
            return {
                label: status,
                icon: Activity,
                className: 'border-border bg-muted text-foreground',
            };
    }
}

export function ClientProgressModal({
                                        client,
                                        onClose,
                                    }: ClientProgressModalProps) {
    const {data, isLoading, isError, refetch} = useClientProgressLogs(
        client?.id ?? null,
    );

    if (!client) return null;

    const summary = data?.summary;
    const logs = data?.logs ?? [];
    const weightTrend = summary?.weightTrend ?? [];
    const adherence = Math.min(100, Math.max(0, summary?.adherencePercentage ?? 0));

    const minWeight =
        weightTrend.length > 0
            ? Math.min(...weightTrend.map((p) => p.weightKg))
            : 0;
    const maxWeight =
        weightTrend.length > 0
            ? Math.max(...weightTrend.map((p) => p.weightKg))
            : 0;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <div
                className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-border/80 bg-card text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                            <Activity className="size-5"/>
                        </div>
                        <div>
                            <h2 className="text-base font-black text-foreground sm:text-lg">
                                گزارش پیشرفت و پایبندی شاگرد
                            </h2>
                            <p className="text-[11px] font-semibold text-muted-foreground">
                                {client.fullName?.trim() || 'ورزشکار'} ({client.phone})
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="rounded-xl p-2 text-muted-foreground hover:bg-muted"
                    >
                        <X className="size-4"/>
                    </button>
                </div>

                <div className="flex-1 space-y-6 overflow-y-auto p-6">
                    {isLoading ? (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                {Array.from({length: 3}).map((_, i) => (
                                    <div
                                        key={i}
                                        className="h-24 animate-pulse rounded-2xl border border-border/60 bg-background/60"
                                    />
                                ))}
                            </div>
                            <div className="h-44 animate-pulse rounded-3xl border border-border/60 bg-background/60"/>
                        </div>
                    ) : isError ? (
                        <div
                            className="flex min-h-[35vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-background/60 p-8 text-center">
                            <AlertCircle className="size-9 text-destructive"/>
                            <h3 className="mt-3 text-sm font-black text-foreground">
                                خطا در دریافت گزارش پیشرفت شاگرد
                            </h3>
                            <Button
                                type="button"
                                size="sm"
                                onClick={() => void refetch()}
                                className="mt-4 h-9 rounded-xl px-4 text-xs font-bold"
                            >
                                <RefreshCw className="size-3.5"/>
                                <span>تلاش مجدد</span>
                            </Button>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div className="rounded-2xl border border-border/75 bg-background/65 p-4">
                  <span className="text-[11px] font-bold text-muted-foreground">
                    درصد پایبندی به برنامه‌ها
                  </span>
                                    <div className="mt-1.5 flex items-baseline justify-between">
                    <span className="text-2xl font-black text-primary">
                      {adherence}%
                    </span>
                                        {summary?.totalLogsCount !== undefined && (
                                            <span className="text-[11px] font-semibold text-muted-foreground">
                        {summary.completedLogsCount ?? 0} از{' '}
                                                {summary.totalLogsCount} گزارش
                      </span>
                                        )}
                                    </div>
                                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-primary transition-all duration-500"
                                            style={{width: `${adherence}%`}}
                                        />
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-border/75 bg-background/65 p-4">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-muted-foreground">
                    <Scale className="size-3.5 text-secondary"/>
                    <span>آخرین وزن ثبت‌شده</span>
                  </span>
                                    <p className="mt-1.5 text-2xl font-black text-foreground">
                                        {summary?.latestWeightKg
                                            ? `${summary.latestWeightKg} کیلوگرم`
                                            : 'ثبت نشده'}
                                    </p>
                                    {summary?.startWeightKg && (
                                        <p className="mt-1 text-[11px] text-muted-foreground">
                                            وزن شروع: {summary.startWeightKg} کیلوگرم
                                        </p>
                                    )}
                                </div>

                                <div className="rounded-2xl border border-border/75 bg-background/65 p-4">
                  <span className="text-[11px] font-bold text-muted-foreground">
                    تغییرات وزنی دوره
                  </span>
                                    <div className="mt-1.5 flex items-center gap-2">
                                        {summary?.weightChangeKg !== null &&
                                        summary?.weightChangeKg !== undefined ? (
                                            <>
                                                {summary.weightChangeKg < 0 ? (
                                                    <TrendingDown className="size-5 text-emerald-500"/>
                                                ) : summary.weightChangeKg > 0 ? (
                                                    <TrendingUp className="size-5 text-amber-500"/>
                                                ) : null}
                                                <span
                                                    dir="ltr"
                                                    className="text-2xl font-black text-foreground"
                                                >
                          {summary.weightChangeKg > 0
                              ? `+${summary.weightChangeKg}`
                              : summary.weightChangeKg}{' '}
                                                    kg
                        </span>
                                            </>
                                        ) : (
                                            <span className="text-sm font-bold text-muted-foreground">
                        داده کافی نیست
                      </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {weightTrend.length > 0 && (
                                <div className="rounded-3xl border border-border/75 bg-background/55 p-5">
                                    <h3 className="text-xs font-black text-foreground sm:text-sm">
                                        نمودار روند تغییرات وزن
                                    </h3>
                                    <div className="mt-4 flex h-36 items-end gap-2.5 overflow-x-auto pb-2">
                                        {weightTrend.map((point, idx) => {
                                            const spread = Math.max(1, maxWeight - minWeight);
                                            const heightPercent =
                                                maxWeight === minWeight
                                                    ? 65
                                                    : Math.round(
                                                        25 + ((point.weightKg - minWeight) / spread) * 75,
                                                    );

                                            return (
                                                <div
                                                    key={`${point.date}-${idx}`}
                                                    className="flex min-w-14 flex-1 flex-col items-center gap-1.5"
                                                >
                          <span className="text-[10px] font-extrabold text-foreground">
                            {point.weightKg}
                          </span>
                                                    <div
                                                        className="flex h-24 w-full items-end justify-center rounded-xl bg-muted/40 p-1">
                                                        <div
                                                            className="w-full max-w-7 rounded-lg bg-primary/85 transition-all"
                                                            style={{height: `${heightPercent}%`}}
                                                        />
                                                    </div>
                                                    <span className="text-[10px] text-muted-foreground">
                            {formatPersianDate(point.date)}
                          </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            <div className="space-y-3">
                                <h3 className="text-xs font-black text-foreground sm:text-sm">
                                    گزارش‌های روزانه ثبت‌شده ({logs.length})
                                </h3>

                                {logs.length === 0 ? (
                                    <div
                                        className="rounded-2xl border border-dashed border-border/80 bg-background/50 p-7 text-center text-xs text-muted-foreground">
                                        این شاگرد هنوز گزارش پیشرفت روزانه‌ای ثبت نکرده است.
                                    </div>
                                ) : (
                                    <div className="space-y-2.5">
                                        {logs.map((log: ProgressLogItem) => {
                                            const statusMeta = getLogStatusMeta(log.status);
                                            const StatusIcon = statusMeta.icon;

                                            return (
                                                <div
                                                    key={log.id}
                                                    className="rounded-2xl border border-border/75 bg-background/60 p-4"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <div className="flex items-center gap-2">
                              <span
                                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${statusMeta.className}`}
                              >
                                <StatusIcon className="size-3"/>
                                <span>{statusMeta.label}</span>
                              </span>

                                                            {log.program?.title && (
                                                                <span
                                                                    className="rounded-lg bg-muted px-2.5 py-0.5 text-[11px] font-bold text-foreground">
                                  {log.program.title}
                                                                    {log.dayNumber
                                                                        ? ` • روز ${log.dayNumber}`
                                                                        : ''}
                                </span>
                                                            )}
                                                        </div>

                                                        <div
                                                            className="flex items-center gap-3 text-[11px] font-semibold text-muted-foreground">
                                                            {log.weightKg !== null &&
                                                                log.weightKg !== undefined && (
                                                                    <span className="font-extrabold text-foreground">
                                    وزن: {log.weightKg} kg
                                  </span>
                                                                )}
                                                            <span className="inline-flex items-center gap-1">
                                <Calendar className="size-3 text-primary"/>
                                <span>{formatPersianDate(log.logDate)}</span>
                              </span>
                                                        </div>
                                                    </div>

                                                    {log.clientNote && (
                                                        <p className="mt-2.5 text-xs leading-relaxed text-foreground/90">
                                                            {log.clientNote}
                                                        </p>
                                                    )}

                                                    {log.photoUrl && (
                                                        <div className="mt-2.5">
                                                            <a
                                                                href={log.photoUrl}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="inline-flex items-center gap-1.5 rounded-xl bg-primary/10 px-3 py-1.5 text-[11px] font-bold text-primary hover:bg-primary/20"
                                                            >
                                                                <span>مشاهده تصویر پیشرفت ارسالی شاگرد</span>
                                                                <ExternalLink className="size-3"/>
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>

                <div className="flex justify-end border-t border-border/70 px-6 py-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="h-10 rounded-xl px-5 text-xs font-bold"
                    >
                        بستن
                    </Button>
                </div>
            </div>
        </div>
    );
}