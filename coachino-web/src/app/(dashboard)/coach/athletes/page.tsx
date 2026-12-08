'use client';

import { useEffect, useState } from 'react';
import {
    AlertCircle,
    ChevronLeft,
    ChevronRight,
    RefreshCw,
    UserPlus,
    Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCoachClients } from '@/hooks/coaching';
import type { CoachClientRelationship } from '@/types/coaching.types';
import { AddCoachClientModal } from './_components/add-coach-client-modal';
import { ClientDetailsModal } from './_components/client-details-modal';
import { ClientProgressModal } from './_components/client-progress-modal';
import { CoachClientCard } from './_components/coach-client-card';
import { CoachClientsHeader } from './_components/coach-clients-header';
import {
    type ClientFilterTab,
    CoachClientsToolbar,
} from './_components/coach-clients-toolbar';
import { ExtendCoachClientModal } from './_components/extend-coach-client-modal';
import { RemoveClientConfirmModal } from './_components/remove-client-confirm-modal';

const PAGE_LIMIT = 9;

export default function CoachClientsPage() {
    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<ClientFilterTab>('ALL');

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedForDetails, setSelectedForDetails] =
        useState<CoachClientRelationship | null>(null);
    const [selectedForProgress, setSelectedForProgress] =
        useState<CoachClientRelationship | null>(null);
    const [selectedForExtend, setSelectedForExtend] =
        useState<CoachClientRelationship | null>(null);
    const [selectedForRemove, setSelectedForRemove] =
        useState<CoachClientRelationship | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchInput.trim());
            setPage(1);
        }, 350);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const handleStatusChange = (nextStatus: ClientFilterTab) => {
        setStatusFilter(nextStatus);
        setPage(1);
    };

    const { data, isLoading, isError, refetch } = useCoachClients({
        page,
        limit: PAGE_LIMIT,
        search: debouncedSearch || undefined,
        status: statusFilter === 'ALL' ? undefined : statusFilter,
    });

    const clients = data?.items ?? [];
    const meta = data?.meta ?? {
        total: 0,
        page: 1,
        limit: PAGE_LIMIT,
        totalPages: 1,
    };

    return (
        <div className="space-y-6">
            <CoachClientsHeader
                capacity={data?.capacity}
                totalClients={meta.total}
                onOpenAddModal={() => setIsAddModalOpen(true)}
            />

            <CoachClientsToolbar
                search={searchInput}
                onSearchChange={setSearchInput}
                statusFilter={statusFilter}
                onStatusFilterChange={handleStatusChange}
                totalCount={meta.total}
            />

            {isLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="h-64 animate-pulse rounded-3xl border border-border/60 bg-card/60"
                        />
                    ))}
                </div>
            ) : isError ? (
                <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/80 p-8 text-center">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                        <AlertCircle className="size-6" />
                    </div>
                    <h2 className="mt-4 text-base font-black text-foreground">
                        خطا در دریافت لیست شاگردان
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                        در ارتباط با سرور مشکلی پیش آمد. لطفاً دوباره تلاش کنید.
                    </p>
                    <Button
                        onClick={() => void refetch()}
                        className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                    >
                        <RefreshCw className="size-3.5" />
                        <span>تلاش مجدد</span>
                    </Button>
                </div>
            ) : clients.length === 0 ? (
                <div className="flex min-h-[42vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                    <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                        <Users className="size-7" />
                    </div>
                    <h3 className="mt-4 text-base font-black text-foreground">
                        {debouncedSearch || statusFilter !== 'ALL'
                            ? 'شاگردی با این فیلتر یافت نشد'
                            : 'هنوز هیچ شاگردی ثبت نکرده‌اید'}
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                        {debouncedSearch || statusFilter !== 'ALL'
                            ? 'عبارت جستجو یا وضعیت فیلتر را تغییر دهید تا شاگردان نمایش داده شوند.'
                            : 'با وارد کردن شماره موبایل ورزشکار، اولین شاگرد خود را اضافه کنید و برنامه تمرینی یا غذایی اختصاصی برایش بنویسید.'}
                    </p>
                    {!debouncedSearch && statusFilter === 'ALL' && (
                        <Button
                            onClick={() => setIsAddModalOpen(true)}
                            className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            <UserPlus className="size-4" />
                            <span>افزودن اولین شاگرد</span>
                        </Button>
                    )}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {clients.map((item) => (
                            <CoachClientCard
                                key={item.id}
                                relationship={item}
                                onViewDetails={setSelectedForDetails}
                                onViewProgress={setSelectedForProgress}
                                onExtend={setSelectedForExtend}
                                onRemove={setSelectedForRemove}
                            />
                        ))}
                    </div>

                    {meta.totalPages > 1 && (
                        <div className="flex items-center justify-between rounded-2xl border border-border/75 bg-card/80 px-4 py-3">
              <span className="text-xs font-semibold text-muted-foreground">
                صفحه {meta.page} از {meta.totalPages}
              </span>

                            <div className="flex items-center gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={page <= 1}
                                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                                    className="h-9 rounded-xl px-3 text-xs font-bold"
                                >
                                    <ChevronRight className="size-4" />
                                    <span>قبلی</span>
                                </Button>

                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={page >= meta.totalPages}
                                    onClick={() =>
                                        setPage((p) => Math.min(meta.totalPages, p + 1))
                                    }
                                    className="h-9 rounded-xl px-3 text-xs font-bold"
                                >
                                    <span>بعدی</span>
                                    <ChevronLeft className="size-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                </>
            )}

            <AddCoachClientModal
                open={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            <ExtendCoachClientModal
                relationship={selectedForExtend}
                onClose={() => setSelectedForExtend(null)}
            />

            <ClientDetailsModal
                relationship={selectedForDetails}
                onClose={() => setSelectedForDetails(null)}
            />

            <ClientProgressModal
                client={selectedForProgress?.client ?? null}
                onClose={() => setSelectedForProgress(null)}
            />

            <RemoveClientConfirmModal
                relationship={selectedForRemove}
                onClose={() => setSelectedForRemove(null)}
            />
        </div>
    );
}