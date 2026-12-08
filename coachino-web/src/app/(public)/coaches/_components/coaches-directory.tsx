'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
    AlertCircle,
    ArrowLeft,
    RotateCcw,
    SearchX,
    Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CoachCard, CoachCardSkeleton } from '@/components/shared/coach-card';
import {
    COACHES_PAGE_CONTENT,
    type CoachSortOption,
} from '@/constants';
import { usePublicCoaches } from '@/hooks/users';
import type { PublicCoachListItem } from '@/types/user.types';
import { CoachesToolbar } from './coaches-toolbar';
import { CoachesPagination } from './coaches-pagination';

const PAGE_LIMIT = 9;

function getMinPlanPrice(coach: PublicCoachListItem): number {
    const plans = Array.isArray(coach.pricingPlans) ? coach.pricingPlans : [];
    const validPrices = plans
        .map((p) => Number(p.priceToman))
        .filter((price) => !Number.isNaN(price) && price > 0);
    return validPrices.length > 0 ? Math.min(...validPrices) : Number.MAX_SAFE_INTEGER;
}

export function CoachesDirectory() {
    const listTopRef = useRef<HTMLDivElement>(null);

    const [page, setPage] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [sortBy, setSortBy] = useState<CoachSortOption>('default');
    const [onlyWithPlans, setOnlyWithPlans] = useState(false);

    // Debounce search input (350ms)
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchInput.trim());
            setPage(1);
        }, 350);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const { data, isLoading, isError, refetch } = usePublicCoaches({
        page,
        limit: PAGE_LIMIT,
        ...(debouncedSearch ? { search: debouncedSearch } : {}),
    });

    const rawItems = data?.items ?? [];

    // Client-side refinement (supports instant search fallback + sorting + active plans filter)
    const processedCoaches = useMemo(() => {
        let list = [...rawItems];

        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            list = list.filter(
                (c) =>
                    (c.fullName && c.fullName.toLowerCase().includes(q)) ||
                    (c.slug && c.slug.toLowerCase().includes(q)) ||
                    (c.bio && c.bio.toLowerCase().includes(q)),
            );
        }

        if (onlyWithPlans) {
            list = list.filter(
                (c) => Array.isArray(c.pricingPlans) && c.pricingPlans.length > 0,
            );
        }

        if (sortBy === 'price_asc') {
            list.sort((a, b) => getMinPlanPrice(a) - getMinPlanPrice(b));
        } else if (sortBy === 'price_desc') {
            list.sort((a, b) => {
                const pa = getMinPlanPrice(a);
                const pb = getMinPlanPrice(b);
                const normA = pa === Number.MAX_SAFE_INTEGER ? -1 : pa;
                const normB = pb === Number.MAX_SAFE_INTEGER ? -1 : pb;
                return normB - normA;
            });
        } else if (sortBy === 'plans_count') {
            list.sort(
                (a, b) =>
                    (Array.isArray(b.pricingPlans) ? b.pricingPlans.length : 0) -
                    (Array.isArray(a.pricingPlans) ? a.pricingPlans.length : 0),
            );
        }

        return list;
    }, [rawItems, debouncedSearch, onlyWithPlans, sortBy]);

    const totalItems =
        debouncedSearch || onlyWithPlans
            ? processedCoaches.length
            : (data?.meta?.total ?? processedCoaches.length);

    const totalPages = data?.meta?.totalPages ?? 1;

    const handlePageChange = (nextPage: number) => {
        setPage(nextPage);
        listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleResetFilters = () => {
        setSearchInput('');
        setDebouncedSearch('');
        setSortBy('default');
        setOnlyWithPlans(false);
        setPage(1);
    };

    const copy = COACHES_PAGE_CONTENT;

    return (
        <div ref={listTopRef} className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-24">
            {/* Search & Filter Toolbar */}
            <CoachesToolbar
                searchQuery={searchInput}
                onSearchChange={setSearchInput}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onlyWithPlans={onlyWithPlans}
                onToggleOnlyWithPlans={() => setOnlyWithPlans((prev) => !prev)}
                totalCount={totalItems}
                isLoading={isLoading}
            />

            {/* Grid / States */}
            <div className="mt-8">
                {isLoading ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <CoachCardSkeleton key={idx} />
                        ))}
                    </div>
                ) : isError ? (
                    <div className="flex flex-col items-center justify-center rounded-[1.75rem] border border-destructive/30 bg-card/75 px-6 py-16 text-center backdrop-blur-xl">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                            <AlertCircle className="size-6" />
                        </div>
                        <h2 className="mt-4 text-base font-black text-foreground">
                            {copy.states.error.title}
                        </h2>
                        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                            {copy.states.error.description}
                        </p>
                        <Button
                            size="sm"
                            onClick={() => refetch()}
                            className="mt-6 h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            <RotateCcw className="size-3.5" />
                            {copy.states.error.retryButtonLabel}
                        </Button>
                    </div>
                ) : processedCoaches.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-border/80 bg-card/65 px-6 py-16 text-center backdrop-blur-xl">
                        <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <SearchX className="size-6" />
                        </div>
                        <h2 className="mt-4 text-base font-black text-foreground">
                            {copy.states.emptySearch.title}
                        </h2>
                        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                            {copy.states.emptySearch.description}
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleResetFilters}
                            className="mt-6 h-10 rounded-xl border-border/85 px-5 text-xs font-bold"
                        >
                            <RotateCcw className="size-3.5" />
                            {copy.states.emptySearch.resetButtonLabel}
                        </Button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {processedCoaches.map((coach, idx) => (
                                <CoachCard
                                    key={coach.coachProfileId ?? coach.slug ?? idx}
                                    coach={coach}
                                />
                            ))}
                        </div>

                        <CoachesPagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={handlePageChange}
                        />
                    </>
                )}
            </div>

            {/* Bottom Coach Onboarding Banner */}
            <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-secondary/30 bg-gradient-to-l from-card via-card/95 to-secondary/10 p-6 shadow-xl shadow-black/[0.04] sm:p-9 dark:shadow-black/35">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -end-16 size-64 rounded-full bg-primary/12 blur-3xl"
                />

                <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                    <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/12 px-3 py-1 text-xs font-bold text-secondary">
              <Sparkles className="size-3.5" />
                {copy.coachBanner.badge}
            </span>
                        <h3 className="mt-3 text-lg font-black tracking-tight text-foreground sm:text-xl">
                            {copy.coachBanner.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {copy.coachBanner.description}
                        </p>
                    </div>

                    <Button
                        variant="secondary"
                        size="lg"
                        className="group h-11 shrink-0 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-secondary/20"
                        render={<Link href={copy.coachBanner.ctaHref} />}
                    >
                        {copy.coachBanner.ctaLabel}
                        <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                    </Button>
                </div>
            </div>
        </div>
    );
}