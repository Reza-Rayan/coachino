'use client';

import {ArrowUpDown, Flame, Search, Users, X} from 'lucide-react';
import {COACHES_PAGE_CONTENT, type CoachSortOption} from '@/constants';
import {cn} from '@/lib/utils';

interface CoachesToolbarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    sortBy: CoachSortOption;
    onSortChange: (value: CoachSortOption) => void;
    onlyWithPlans: boolean;
    onToggleOnlyWithPlans: () => void;
    totalCount: number;
    isLoading: boolean;
}

export function CoachesToolbar({
                                   searchQuery,
                                   onSearchChange,
                                   sortBy,
                                   onSortChange,
                                   onlyWithPlans,
                                   onToggleOnlyWithPlans,
                                   totalCount,
                                   isLoading,
                               }: CoachesToolbarProps) {
    const copy = COACHES_PAGE_CONTENT.toolbar;

    return (
        <div
            className="rounded-[1.5rem] border border-border/80 bg-card/85 p-3.5 shadow-xl shadow-black/[0.03] backdrop-blur-xl sm:p-4 dark:shadow-black/30">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                {/* Search Input */}
                <div className="relative flex-1">
                    <Search
                        className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-muted-foreground"/>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder={copy.searchPlaceholder}
                        className="h-11 w-full rounded-xl border border-border/80 bg-background/80 ps-10 pe-10 text-xs font-medium text-foreground placeholder:text-muted-foreground/75 transition-colors focus:border-primary/60 focus:outline-none sm:text-sm"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label={copy.clearSearchLabel}
                            className="absolute top-1/2 end-2.5 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5"/>
                        </button>
                    )}
                </div>

                {/* Filter & Sort Controls */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                    {/* Toggle: Only coaches with active plans */}
                    <button
                        type="button"
                        onClick={onToggleOnlyWithPlans}
                        className={cn(
                            'inline-flex h-11 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-bold transition-all',
                            onlyWithPlans
                                ? 'border-primary/45 bg-primary/12 text-primary shadow-xs'
                                : 'border-border/80 bg-background/80 text-muted-foreground hover:border-primary/30 hover:text-foreground',
                        )}
                    >
                        <Flame
                            className={cn(
                                'size-3.5',
                                onlyWithPlans ? 'text-primary' : 'text-muted-foreground',
                            )}
                        />
                        <span>{copy.onlyWithPlansLabel}</span>
                    </button>

                    {/* Sort Selector */}
                    <div
                        className="relative inline-flex h-11 items-center rounded-xl border border-border/80 bg-background/80 px-3">
                        <ArrowUpDown className="me-1.5 size-3.5 shrink-0 text-secondary"/>
                        <label htmlFor="coach-sort" className="sr-only">
                            {copy.sortLabel}
                        </label>
                        <select
                            id="coach-sort"
                            value={sortBy}
                            onChange={(e) => onSortChange(e.target.value as CoachSortOption)}
                            className="cursor-pointer bg-transparent pe-1 text-xs font-bold text-foreground focus:outline-none"
                        >
                            {copy.sortOptions.map((opt) => (
                                <option
                                    key={opt.value}
                                    value={opt.value}
                                    className="bg-card text-foreground"
                                >
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Live Counter Badge */}
                    <div
                        className="ms-auto inline-flex h-11 items-center gap-1.5 rounded-xl border border-border/70 bg-muted/40 px-3.5 text-xs font-semibold text-muted-foreground lg:ms-0">
                        <Users className="size-3.5 text-primary"/>
                        {isLoading ? (
                            <span className="inline-block h-3.5 w-16 animate-pulse rounded bg-muted"/>
                        ) : (
                            <span>
                {copy.totalCountPrefix}{' '}
                                <strong className="font-black text-foreground">
                  {totalCount.toLocaleString('fa-IR')}
                </strong>{' '}
                                {copy.totalCountSuffix}
              </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}