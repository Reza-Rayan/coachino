'use client';

import {ExternalLink, History} from 'lucide-react';
import type {CoachSubscriptionItem} from '@/types/subscription.types';

interface SubscriptionHistoryTableProps {
    items: CoachSubscriptionItem[];
}

function getStatusBadge(status: string) {
    switch (status) {
        case 'ACTIVE':
            return {
                label: 'فعال و تاییدشده',
                className: 'border-emerald-500/30 bg-emerald-500/12 text-emerald-500',
            };
        case 'PENDING':
            return {
                label: 'در انتظار بررسی ادمین',
                className: 'border-amber-500/30 bg-amber-500/12 text-amber-500',
            };
        case 'REJECTED':
            return {
                label: 'رد شده',
                className: 'border-destructive/30 bg-destructive/12 text-destructive',
            };
        case 'EXPIRED':
            return {
                label: 'منقضی‌شده',
                className: 'border-border bg-muted text-muted-foreground',
            };
        default:
            return {
                label: status,
                className: 'border-border bg-muted text-foreground',
            };
    }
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

export function SubscriptionHistoryTable({
                                             items,
                                         }: SubscriptionHistoryTableProps) {
    return (
        <section className="space-y-4">
            <div className="flex items-center gap-2">
                <History className="size-5 text-primary"/>
                <h2 className="text-base font-black text-foreground sm:text-lg">
                    تاریخچه اشتراک‌ها و درخواست‌های من
                </h2>
            </div>

            {items.length === 0 ? (
                <div
                    className="rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center text-xs text-muted-foreground">
                    هنوز هیچ درخواست اشتراکی ثبت نکرده‌اید.
                </div>
            ) : (
                <div className="overflow-x-auto rounded-3xl border border-border/80 bg-card/90">
                    <table className="w-full text-start text-xs">
                        <thead className="border-b border-border/70 bg-muted/40 text-muted-foreground">
                        <tr>
                            <th className="px-4 py-3.5 text-start font-extrabold">پلن</th>
                            <th className="px-4 py-3.5 text-start font-extrabold">
                                تاریخ ثبت
                            </th>
                            <th className="px-4 py-3.5 text-start font-extrabold">
                                کد پیگیری
                            </th>
                            <th className="px-4 py-3.5 text-start font-extrabold">
                                وضعیت
                            </th>
                            <th className="px-4 py-3.5 text-start font-extrabold">
                                توضیحات مدیریت
                            </th>
                            <th className="px-4 py-3.5 text-start font-extrabold">
                                رسید واریزی
                            </th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-border/60">
                        {items.map((item) => {
                            const badge = getStatusBadge(item.status);
                            return (
                                <tr
                                    key={item.id}
                                    className="transition-colors hover:bg-muted/25"
                                >
                                    <td className="px-4 py-3.5 font-black text-foreground">
                                        {item.plan?.name ?? 'پلن اشتراک'}
                                    </td>
                                    <td className="px-4 py-3.5 font-medium text-muted-foreground">
                                        {formatPersianDate(item.createdAt)}
                                    </td>
                                    <td
                                        dir="ltr"
                                        className="px-4 py-3.5 text-right font-mono font-bold text-foreground"
                                    >
                                        {item.trackingCode || '—'}
                                    </td>
                                    <td className="px-4 py-3.5">
                      <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                                    </td>
                                    <td className="max-w-xs px-4 py-3.5 text-[11px] text-muted-foreground">
                                        {item.adminNote || '—'}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {item.receiptUrl ? (
                                            <a
                                                href={item.receiptUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                                            >
                                                <span>مشاهده فیش</span>
                                                <ExternalLink className="size-3"/>
                                            </a>
                                        ) : (
                                            <span className="text-muted-foreground">—</span>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}