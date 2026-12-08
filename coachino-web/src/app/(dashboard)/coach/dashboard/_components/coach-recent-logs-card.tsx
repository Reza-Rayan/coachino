import {Activity, Clock} from 'lucide-react';
import type {RecentClientLogItem} from '@/types/dashboard.types';

interface CoachRecentLogsCardProps {
    logs: RecentClientLogItem[];
}

function formatRelativeTime(dateStr?: string): string {
    if (!dateStr) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }).format(new Date(dateStr));
    } catch {
        return '—';
    }
}

export function CoachRecentLogsCard({logs}: CoachRecentLogsCardProps) {
    return (
        <div className="rounded-3xl border border-border/75 bg-card/80 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-base font-black text-foreground">
                        گزارش‌های اخیر شاگردان
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        آخرین ثبت وزن، تمرین یا بازخوردهای ارسالی ورزشکاران
                    </p>
                </div>

                <span className="flex size-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
          <Activity className="size-4"/>
        </span>
            </div>

            {logs.length === 0 ? (
                <div
                    className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-background/40 px-4 py-10 text-center">
                    <Clock className="size-8 text-muted-foreground/60"/>
                    <p className="mt-3 text-xs font-bold text-foreground">
                        هنوز گزارشی ثبت نشده است
                    </p>
                    <p className="mt-1 max-w-xs text-[11px] text-muted-foreground">
                        به‌محض ثبت تمرین یا آپدیت وضعیت بدنی توسط شاگردان، اینجا نمایش داده
                        می‌شود.
                    </p>
                </div>
            ) : (
                <div className="mt-5 space-y-2.5">
                    {logs.map((log) => {
                        const clientName =
                            log.client?.fullName?.replace(/\(.*?\)/g, '').trim() ||
                            'ورزشکار';

                        return (
                            <div
                                key={log.id}
                                className="flex items-start justify-between gap-3 rounded-2xl border border-border/70 bg-background/65 p-3.5"
                            >
                                <div className="flex items-start gap-3">
                                    <div
                                        className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-xs font-black text-primary">
                                        {clientName.slice(0, 2)}
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-foreground">
                                            {clientName}
                                            {log.title ? ` — ${log.title}` : ''}
                                        </p>
                                        {log.description && (
                                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                                                {log.description}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <span
                                    dir="ltr"
                                    className="shrink-0 text-[10px] font-medium text-muted-foreground"
                                >
                  {formatRelativeTime(log.createdAt)}
                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}