'use client';

import {ArrowUpDown, Search, SlidersHorizontal, X} from 'lucide-react';
import {cn} from '@/lib/utils';

export type PlanDurationFilter = 'ALL' | '30' | '60' | '90';
export type PlanSortOption = 'newest' | 'price_asc' | 'price_desc' | 'duration_asc';

interface PlansFilterBarProps {
    search: string;
    onSearchChange: (val: string) => void;
    duration: PlanDurationFilter;
    onDurationChange: (val: PlanDurationFilter) => void;
    sortBy: PlanSortOption;
    onSortByChange: (val: PlanSortOption) => void;
    resultsCount: number;
}

const DURATION_OPTIONS: Array<{ value: PlanDurationFilter; label: string }> = [
    {value: 'ALL', label: 'همه دوره‌ها'},
    {value: '30', label: '۱ ماهه (۳۰ روز)'},
    {value: '60', label: '۲ ماهه (۶۰ روز)'},
    {value: '90', label: '۳ ماهه (۹۰ روز)'},
];

export function PlansFilterBar({
                                   search,
                                   onSearchChange,
                                   duration,
                                   onDurationChange,
                                   sortBy,
                                   onSortByChange,
                                   resultsCount,
                               }: PlansFilterBarProps) {
    return (
        <div className="rounded-3xl border border-border/80 bg-card/80 p-4 shadow-sm backdrop-blur-xl sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative flex-1 lg:max-w-md">
                    <Search
                        className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-muted-foreground"/>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="جستجوی عنوان پلن، ویژگی یا نام مربی..."
                        className="h-11 w-full rounded-2xl border border-border/80 bg-background/80 ps-10 pe-9 text-xs font-medium text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="پاک کردن جستجو"
                            className="absolute top-1/2 end-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <X className="size-3.5"/>
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
          <span className="hidden items-center gap-1 text-xs font-bold text-muted-foreground sm:inline-flex">
            <SlidersHorizontal className="size-3.5 text-primary"/>
            مدت دوره:
          </span>

                    {DURATION_OPTIONS.map((opt) => (
                        <button
                            key={opt.value}
                            type="button"
                            onClick={() => onDurationChange(opt.value)}
                            className={cn(
                                'rounded-xl px-3 py-2 text-xs font-bold transition-all',
                                duration === opt.value
                                    ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                                    : 'border border-border/75 bg-background/75 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                            )}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>

                <div className="flex items-center justify-between gap-3 lg:justify-end">
                    <div className="relative">
                        <ArrowUpDown
                            className="pointer-events-none absolute top-1/2 start-3 size-3.5 -translate-y-1/2 text-muted-foreground"/>
                        <select
                            value={sortBy}
                            onChange={(e) => onSortByChange(e.target.value as PlanSortOption)}
                            aria-label="مرتب‌سازی پلن‌ها"
                            className="h-10 appearance-none rounded-xl border border-border/80 bg-background/80 ps-8 pe-4 text-xs font-bold text-foreground transition-colors focus:border-primary focus:outline-none"
                        >
                            <option value="newest">جدیدترین پلن‌ها</option>
                            <option value="price_asc">ارزان‌ترین</option>
                            <option value="price_desc">گران‌ترین</option>
                            <option value="duration_asc">کوتاه‌ترین دوره</option>
                        </select>
                    </div>

                    <span className="text-[11px] font-bold text-muted-foreground">
            {new Intl.NumberFormat('fa-IR').format(resultsCount)} نتیجه
          </span>
                </div>
            </div>
        </div>
    );
}