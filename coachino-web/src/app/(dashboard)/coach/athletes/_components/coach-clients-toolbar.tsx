'use client';

import {Search, X} from 'lucide-react';
import type {CoachingRelationshipStatus} from '@/types/coaching.types';

export type ClientFilterTab = 'ALL' | CoachingRelationshipStatus;

interface CoachClientsToolbarProps {
    search: string;
    onSearchChange: (value: string) => void;
    statusFilter: ClientFilterTab;
    onStatusFilterChange: (status: ClientFilterTab) => void;
    totalCount: number;
}

const FILTER_TABS: Array<{ value: ClientFilterTab; label: string }> = [
    {value: 'ALL', label: 'همه شاگردان'},
    {value: 'ACTIVE', label: 'فعال'},
    {value: 'EXPIRED', label: 'منقضی‌شده'},
    {value: 'CANCELLED', label: 'لغوشده'},
];

export function CoachClientsToolbar({
                                        search,
                                        onSearchChange,
                                        statusFilter,
                                        onStatusFilterChange,
                                        totalCount,
                                    }: CoachClientsToolbarProps) {
    return (
        <div
            className="flex flex-col gap-3 rounded-3xl border border-border/80 bg-card/85 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
                {FILTER_TABS.map((tab) => {
                    const isActive = statusFilter === tab.value;
                    return (
                        <button
                            key={tab.value}
                            type="button"
                            onClick={() => onStatusFilterChange(tab.value)}
                            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                                isActive
                                    ? 'bg-primary text-primary-foreground shadow-xs'
                                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            }`}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center gap-3">
                <div className="relative w-full sm:w-72">
                    <Search
                        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"/>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="جستجو با نام یا شماره موبایل..."
                        className="h-10 w-full rounded-xl border border-border/80 bg-background/80 pr-10 pl-9 text-xs font-medium text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="پاک کردن جستجو"
                            className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5"/>
                        </button>
                    )}
                </div>

                <span
                    className="hidden shrink-0 rounded-xl border border-border/70 bg-background/60 px-3 py-2 text-[11px] font-bold text-muted-foreground xl:inline-flex">
          {totalCount} مورد
        </span>
            </div>
        </div>
    );
}