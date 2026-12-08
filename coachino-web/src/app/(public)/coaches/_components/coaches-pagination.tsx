'use client';

import {ChevronLeft, ChevronRight} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {COACHES_PAGE_CONTENT} from '@/constants';
import {cn} from '@/lib/utils';

interface CoachesPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export function CoachesPagination({
                                      currentPage,
                                      totalPages,
                                      onPageChange,
                                  }: CoachesPaginationProps) {
    if (totalPages <= 1) return null;

    const copy = COACHES_PAGE_CONTENT.pagination;

    const pages = Array.from({length: totalPages}, (_, i) => i + 1).filter(
        (p) =>
            p === 1 ||
            p === totalPages ||
            (p >= currentPage - 1 && p <= currentPage + 1),
    );

    return (
        <nav
            aria-label="صفحه‌بندی مربیان"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
            <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="h-10 rounded-xl border-border/80 bg-card/85 px-3.5 text-xs font-bold backdrop-blur-md"
            >
                <ChevronRight className="size-4"/>
                <span>{copy.prevLabel}</span>
            </Button>

            <div className="flex items-center gap-1.5">
                {pages.map((page, idx) => {
                    const prevPage = pages[idx - 1];
                    const showEllipsis = prevPage && page - prevPage > 1;
                    const isCurrent = page === currentPage;

                    return (
                        <div key={page} className="flex items-center gap-1.5">
                            {showEllipsis && (
                                <span className="px-1 text-xs font-bold text-muted-foreground">
                  ...
                </span>
                            )}

                            <button
                                type="button"
                                onClick={() => onPageChange(page)}
                                aria-current={isCurrent ? 'page' : undefined}
                                className={cn(
                                    'flex size-10 items-center justify-center rounded-xl border text-xs font-black transition-all',
                                    isCurrent
                                        ? 'border-primary bg-primary text-primary-foreground shadow-md shadow-primary/25'
                                        : 'border-border/80 bg-card/85 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                                )}
                            >
                                {page.toLocaleString('fa-IR')}
                            </button>
                        </div>
                    );
                })}
            </div>

            <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="h-10 rounded-xl border-border/80 bg-card/85 px-3.5 text-xs font-bold backdrop-blur-md"
            >
                <span>{copy.nextLabel}</span>
                <ChevronLeft className="size-4"/>
            </Button>
        </nav>
    );
}