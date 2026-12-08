'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowLeft, BadgeCheck, CalendarDays, Dumbbell, Flame, Sparkles, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {COACH_CARD_LABELS} from '@/constants';
import {cn} from '@/lib/utils';
import type {PublicCoachListItem} from '@/types/user.types';

interface CoachCardProps {
    coach: PublicCoachListItem;
    className?: string;
}

function getInitials(fullName: string | null): string {
    if (!fullName?.trim()) return COACH_CARD_LABELS.defaultInitials;
    const cleaned = fullName.replace(/\(.*?\)/g, '').trim();
    const parts = cleaned.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2);
    return `${parts[0][0]}${parts[1][0]}`;
}

function getStartingPrice(coach: PublicCoachListItem): number | null {
    const plans = Array.isArray(coach.pricingPlans) ? coach.pricingPlans : [];
    if (plans.length === 0) return null;

    const prices = plans
        .map((p) => Number(p.priceToman))
        .filter((price) => !Number.isNaN(price) && price > 0);

    if (prices.length === 0) return null;
    return Math.min(...prices);
}

export function CoachCard({coach, className}: CoachCardProps) {
    const [avatarError, setAvatarError] = useState(false);
    const [logoError, setLogoError] = useState(false);

    const {slug, fullName, avatarUrl, bio, brandLogoUrl, pricingPlans} = coach;
    const displayName =
        fullName?.replace(/\(.*?\)/g, '').trim() || COACH_CARD_LABELS.defaultName;
    const startingPrice = getStartingPrice(coach);
    const plans = Array.isArray(pricingPlans) ? pricingPlans : [];

    return (
        <article
            className={cn(
                'group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/90 shadow-xl shadow-black/[0.04] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 dark:shadow-black/40',
                className,
            )}
        >
            <div>
                <div className="relative h-64 w-full overflow-hidden bg-muted sm:h-72">
                    {avatarUrl && !avatarError ? (
                        <img
                            src={avatarUrl}
                            alt={displayName}
                            onError={() => setAvatarError(true)}
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                    ) : (
                        <div
                            className="coachino-gradient flex h-full w-full items-center justify-center text-4xl font-black text-primary-foreground">
                            {getInitials(fullName)}
                        </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/45 to-black/20"/>

                    <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
            <span
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 shadow-sm backdrop-blur-md dark:text-emerald-400">
              <span className="relative flex size-2">
                <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"/>
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500"/>
              </span>
                {COACH_CARD_LABELS.acceptingBadge}
            </span>

                        <span
                            className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-background/80 px-2.5 py-1 text-[11px] font-bold text-primary shadow-sm backdrop-blur-md">
              <Sparkles className="size-3"/>
                            {COACH_CARD_LABELS.verifiedBadge}
            </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 px-5 pb-3">
                        <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                                <Link
                                    href={`/coaches/${slug}`}
                                    className="truncate text-xl font-black tracking-tight text-foreground transition-colors group-hover:text-primary"
                                >
                                    {displayName}
                                </Link>
                                <BadgeCheck className="size-5 shrink-0 text-primary"/>
                            </div>

                            <span
                                dir="ltr"
                                className="mt-1 inline-block rounded-lg border border-border/75 bg-background/80 px-2 py-0.5 text-[11px] font-medium text-muted-foreground backdrop-blur-md"
                            >
                @{slug}
              </span>
                        </div>

                        {brandLogoUrl && !logoError && (
                            <div
                                className="size-10 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-background/90 p-1 shadow-md backdrop-blur-md">
                                <img
                                    src={brandLogoUrl}
                                    alt={displayName}
                                    onError={() => setLogoError(true)}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                        )}
                    </div>
                </div>

                <div className="px-5 pt-2 pb-5">
                    <p className="line-clamp-2 min-h-[2.6rem] text-xs leading-relaxed text-muted-foreground">
                        {bio || COACH_CARD_LABELS.defaultBio}
                    </p>

                    <div className="mt-4">
                        {plans.length > 0 ? (
                            <div className="space-y-1.5">
                                <p className="text-[11px] font-semibold text-muted-foreground">
                                    {COACH_CARD_LABELS.activePlansPrefix} (
                                    {plans.length.toLocaleString('fa-IR')}{' '}
                                    {COACH_CARD_LABELS.plansUnit}):
                                </p>
                                <div className="flex flex-wrap gap-1.5">
                                    {plans.slice(0, 2).map((plan, idx) => (
                                        <span
                                            key={plan.id ?? `${plan.title}-${idx}`}
                                            className="inline-flex items-center gap-1.5 rounded-xl border border-primary/20 bg-primary/8 px-2.5 py-1 text-[11px] font-semibold text-foreground"
                                        >
                      <Flame className="size-3 text-primary"/>
                      <span className="max-w-[11rem] truncate">{plan.title}</span>
                    </span>
                                    ))}
                                    {plans.length > 2 && (
                                        <span
                                            className="rounded-xl border border-border/70 bg-muted/50 px-2 py-1 text-[11px] font-medium text-muted-foreground">
                      +{(plans.length - 2).toLocaleString('fa-IR')}{' '}
                                            {COACH_CARD_LABELS.morePlansSuffix}
                    </span>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-2">
                                <div
                                    className="flex items-center gap-2 rounded-xl border border-border/65 bg-background/60 px-2.5 py-2 text-[11px] font-medium text-muted-foreground">
                                    <Dumbbell className="size-3.5 shrink-0 text-primary"/>
                                    <span className="truncate">
                    {COACH_CARD_LABELS.highlights.workout}
                  </span>
                                </div>
                                <div
                                    className="flex items-center gap-2 rounded-xl border border-border/65 bg-background/60 px-2.5 py-2 text-[11px] font-medium text-muted-foreground">
                                    <Utensils className="size-3.5 shrink-0 text-primary"/>
                                    <span className="truncate">
                    {COACH_CARD_LABELS.highlights.nutrition}
                  </span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border/65 bg-muted/25 px-5 py-3.5">
                <div className="min-w-0">
                    {startingPrice !== null ? (
                        <>
                            <p className="text-[10px] font-medium text-muted-foreground">
                                {COACH_CARD_LABELS.pricing.startingFrom}
                            </p>
                            <p className="mt-0.5 truncate text-sm font-black text-foreground">
                                {startingPrice.toLocaleString('fa-IR')}{' '}
                                <span className="text-[11px] font-normal text-muted-foreground">
                  {COACH_CARD_LABELS.pricing.currency}
                </span>
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="text-[10px] font-medium text-muted-foreground">
                                {COACH_CARD_LABELS.pricing.cooperationType}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs font-bold text-foreground">
                                <CalendarDays className="size-3.5 text-primary"/>
                                <span>{COACH_CARD_LABELS.pricing.monthlyPlans}</span>
                            </p>
                        </>
                    )}
                </div>

                <Button
                    variant="secondary"
                    size="sm"
                    className="group/btn h-10 shrink-0 rounded-xl px-4 text-xs font-bold shadow-md shadow-secondary/20 transition-all hover:shadow-lg hover:shadow-secondary/30"
                    render={<Link href={`/coaches/${slug}`}/>}
                >
                    {COACH_CARD_LABELS.profileCta}
                    <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover/btn:-translate-x-1"/>
                </Button>
            </div>
        </article>
    );
}

export function CoachCardSkeleton() {
    return (
        <div
            className="flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/75 bg-card/75">
            <div>
                <div className="h-64 w-full animate-pulse bg-muted/70 sm:h-72"/>
                <div className="px-5 pt-3 pb-5">
                    <div className="space-y-2">
                        <div className="h-3 w-full animate-pulse rounded bg-muted"/>
                        <div className="h-3 w-4/5 animate-pulse rounded bg-muted"/>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                        <div className="h-8 animate-pulse rounded-xl bg-muted"/>
                        <div className="h-8 animate-pulse rounded-xl bg-muted"/>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-border/60 bg-muted/20 px-5 py-3.5">
                <div className="space-y-1.5">
                    <div className="h-2.5 w-14 animate-pulse rounded bg-muted"/>
                    <div className="h-4 w-24 animate-pulse rounded bg-muted"/>
                </div>
                <div className="h-10 w-28 animate-pulse rounded-xl bg-muted"/>
            </div>
        </div>
    );
}