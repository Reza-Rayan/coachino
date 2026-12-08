import Link from 'next/link';
import { ArrowUpLeft, CalendarClock, CheckCircle2 } from 'lucide-react';
import type { ExpiringSoonClientItem } from '@/types/dashboard.types';

interface CoachExpiringClientsCardProps {
    clients: ExpiringSoonClientItem[];
}

function formatPersianDate(dateStr?: string): string {
    if (!dateStr) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            month: 'short',
            day: 'numeric',
        }).format(new Date(dateStr));
    } catch {
        return '—';
    }
}

export function CoachExpiringClientsCard({
                                             clients,
                                         }: CoachExpiringClientsCardProps) {
    return (
        <div className="rounded-3xl border border-border/75 bg-card/80 p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-base font-black text-foreground">
                        اشتراک‌های رو به اتمام
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                        شاگردانی که دوره آن‌ها به‌زودی به پایان می‌رسد
                    </p>
                </div>

                <Link
                    href="/coach/athletes"
                    className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-background/75 px-3 py-1.5 text-xs font-bold text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                    <span>همه شاگردان</span>
                    <ArrowUpLeft className="size-3.5" />
                </Link>
            </div>

            {clients.length === 0 ? (
                <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-background/40 px-4 py-10 text-center">
                    <CheckCircle2 className="size-8 text-primary/70" />
                    <p className="mt-3 text-xs font-bold text-foreground">
                        هیچ اشتراک رو به اتمامی وجود ندارد
                    </p>
                    <p className="mt-1 max-w-xs text-[11px] text-muted-foreground">
                        تمام شاگردان فعال شما در حال حاضر اعتبار کافی دارند.
                    </p>
                </div>
            ) : (
                <div className="mt-5 space-y-2.5">
                    {clients.map((client) => {
                        const cleanName =
                            client.fullName?.replace(/\(.*?\)/g, '').trim() ||
                            'ورزشکار کوچینو';

                        return (
                            <div
                                key={client.id}
                                className="flex items-center justify-between rounded-2xl border border-border/70 bg-background/65 p-3.5 transition-colors hover:border-amber-500/40"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/14 text-xs font-black text-amber-400">
                                        {cleanName.slice(0, 2)}
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-foreground">
                                            {cleanName}
                                        </p>
                                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                                            {client.planTitle || 'دوره مربیگری'}
                                        </p>
                                    </div>
                                </div>

                                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-1 text-[10px] font-bold text-amber-400">
                  <CalendarClock className="size-3" />
                                    {client.daysLeft !== undefined
                                        ? `${new Intl.NumberFormat('fa-IR').format(client.daysLeft)} روز مانده`
                                        : formatPersianDate(client.expiresAt)}
                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}