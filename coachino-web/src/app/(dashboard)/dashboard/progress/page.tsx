'use client';

import { useState } from 'react';
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    ClipboardPlus,
    LineChart,
    RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    useDeleteProgressLog,
    useMyProgressLogs,
    useMyProgressSummary,
} from '@/hooks/progress-logs';
import { CreateProgressLogModal } from './_components/create-progress-log-modal';
import { ProgressLogCard } from './_components/progress-log-card';
import { ProgressSummaryOverview } from './_components/progress-summary-overview';

export default function ClientProgressPage() {
    const [page, setPage] = useState(1);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const summaryQuery = useMyProgressSummary();
    const logsQuery = useMyProgressLogs({ page, limit: 10 });
    const deleteMutation = useDeleteProgressLog();

    const handleDelete = async (id: string) => {
        setDeletingId(id);
        try {
            await deleteMutation.mutateAsync(id);
        } finally {
            setDeletingId(null);
        }
    };

    const isLoading = summaryQuery.isLoading && logsQuery.isLoading;
    const isError = summaryQuery.isError && logsQuery.isError;

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-24 animate-pulse rounded-3xl border border-border/60 bg-card/60" />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div
                            key={i}
                            className="h-32 animate-pulse rounded-3xl border border-border/60 bg-card/60"
                        />
                    ))}
                </div>
                <div className="h-64 animate-pulse rounded-[2rem] border border-border/60 bg-card/60" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/75 p-8 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                    <AlertCircle className="size-6" />
                </div>
                <h2 className="mt-4 text-base font-black text-foreground">
                    خطا در دریافت گزارش‌های پیشرفت
                </h2>
                <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                    ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.
                </p>
                <Button
                    onClick={() => {
                        void summaryQuery.refetch();
                        void logsQuery.refetch();
                    }}
                    className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                >
                    <RefreshCw className="size-3.5" />
                    <span>تلاش مجدد</span>
                </Button>
            </div>
        );
    }

    const logs = logsQuery.data?.items ?? [];
    const meta = logsQuery.data?.meta;

    return (
        <div className="space-y-6">
            <header className="flex flex-col justify-between gap-4 rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                        <LineChart className="size-6" />
                    </div>
                    <div>
                        <h1 className="text-lg font-black text-foreground sm:text-xl">
                            گزارش پیشرفت و روند پایبندی
                        </h1>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            مشاهده تاریخچه گزارش‌های تمرین و تغذیه، نمودار وزن و تصاویر پیشرفت
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={() => setIsCreateModalOpen(true)}
                    className="h-10 rounded-xl px-4 text-xs font-black"
                >
                    <ClipboardPlus className="size-4" />
                    <span>ثبت گزارش امروز</span>
                </Button>
            </header>

            <ProgressSummaryOverview summary={summaryQuery.data} />

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-sm font-black text-foreground sm:text-base">
                        تاریخچه گزارش‌های ثبت‌شده
                    </h2>
                    {meta && (
                        <span className="text-xs font-bold text-muted-foreground">
              مجموع: {meta.total} گزارش
            </span>
                    )}
                </div>

                {logs.length === 0 ? (
                    <div className="flex min-h-[34vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                        <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                            <LineChart className="size-7" />
                        </div>
                        <h3 className="mt-4 text-base font-black text-foreground">
                            هنوز گزارشی ثبت نکرده‌اید
                        </h3>
                        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                            با ثبت روزانه انجام تمرینات، رعایت رژیم و وزن خود، مربی می‌تواند
                            روند پیشرفتتان را دقیق‌تر دنبال کند.
                        </p>
                        <Button
                            type="button"
                            onClick={() => setIsCreateModalOpen(true)}
                            className="mt-5 h-10 rounded-xl px-5 text-xs font-black"
                        >
                            <ClipboardPlus className="size-4" />
                            <span>ثبت اولین گزارش پیشرفت</span>
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {logs.map((log) => (
                            <ProgressLogCard
                                key={log.id}
                                log={log}
                                isDeleting={deletingId === log.id}
                                onDelete={(id) => void handleDelete(id)}
                            />
                        ))}
                    </div>
                )}

                {meta && meta.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={page <= 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            className="h-9 rounded-xl px-3 text-xs font-bold"
                        >
                            <ChevronRight className="size-4" />
                            <span>قبلی</span>
                        </Button>

                        <span className="px-3 text-xs font-bold text-muted-foreground">
              صفحه {meta.page} از {meta.totalPages}
            </span>

                        <Button
                            type="button"
                            variant="outline"
                            disabled={page >= meta.totalPages}
                            onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                            className="h-9 rounded-xl px-3 text-xs font-bold"
                        >
                            <span>بعدی</span>
                            <ChevronLeft className="size-4" />
                        </Button>
                    </div>
                )}
            </section>

            <CreateProgressLogModal
                open={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />
        </div>
    );
}