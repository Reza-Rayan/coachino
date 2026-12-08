'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, RotateCcw, UserX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COACH_PROFILE_CONTENT } from '@/constants';
import { usePublicCoachBySlug } from '@/hooks/users';
import { CoachProfileHeader } from './coach-profile-header';
import { CoachPricingPlans } from './coach-pricing-plans';
import { CoachPaymentCard } from './coach-payment-card';
import { CoachBookingSidebar } from './coach-booking-sidebar';

interface CoachProfileViewProps {
    slug: string;
}

export function CoachProfileView({ slug }: CoachProfileViewProps) {
    const { data: coach, isLoading, isError, refetch } = usePublicCoachBySlug(slug);
    const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);

    const copy = COACH_PROFILE_CONTENT;

    if (isLoading) {
        return <CoachProfileSkeleton />;
    }

    if (isError) {
        return (
            <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
                <div className="flex flex-col items-center justify-center rounded-[2rem] border border-destructive/30 bg-card/80 px-6 py-16 text-center backdrop-blur-xl">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                        <AlertCircle className="size-6" />
                    </div>
                    <h1 className="mt-4 text-lg font-black text-foreground">
                        {copy.states.error.title}
                    </h1>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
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
            </div>
        );
    }

    if (!coach) {
        return (
            <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
                <div className="flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-border/80 bg-card/70 px-6 py-16 text-center backdrop-blur-xl">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <UserX className="size-6" />
                    </div>
                    <h1 className="mt-4 text-lg font-black text-foreground">
                        {copy.states.notFound.title}
                    </h1>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                        {copy.states.notFound.description}
                    </p>
                    <Button
                        size="sm"
                        className="mt-6 h-10 rounded-xl px-5 text-xs font-bold"
                        render={<Link href="/coaches" />}
                    >
                        <ArrowRight className="size-3.5" />
                        {copy.states.notFound.backButtonLabel}
                    </Button>
                </div>
            </div>
        );
    }

    const plans = Array.isArray(coach.pricingPlans) ? coach.pricingPlans : [];
    const activePlan = plans[selectedPlanIndex] ?? plans[0] ?? null;

    return (
        <div className="relative isolate pt-8 pb-20 sm:pt-12 sm:pb-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute top-20 start-1/3 size-96 rounded-full bg-primary/10 blur-[140px]" />
            </div>

            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Main Column (8 cols) */}
                    <div className="space-y-8 lg:col-span-8">
                        <CoachProfileHeader coach={coach} />

                        <CoachPricingPlans
                            plans={plans}
                            selectedPlanIndex={selectedPlanIndex}
                            onSelectPlan={setSelectedPlanIndex}
                        />

                        <CoachPaymentCard paymentInfo={coach.paymentInfo} />
                    </div>

                    {/* Sticky Sidebar Column (4 cols) */}
                    <div className="lg:col-span-4">
                        <div className="lg:sticky lg:top-24">
                            <CoachBookingSidebar coach={coach} selectedPlan={activePlan} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function CoachProfileSkeleton() {
    return (
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="space-y-8 lg:col-span-8">
                    <div className="h-5 w-48 animate-pulse rounded-lg bg-muted" />
                    <div className="overflow-hidden rounded-[2rem] border border-border/70 bg-card/75">
                        <div className="h-36 w-full animate-pulse bg-muted" />
                        <div className="space-y-4 p-6 sm:p-8">
                            <div className="flex items-end gap-4">
                                <div className="-mt-16 size-28 animate-pulse rounded-3xl border-4 border-card bg-muted" />
                                <div className="space-y-2">
                                    <div className="h-6 w-44 animate-pulse rounded-lg bg-muted" />
                                    <div className="h-4 w-28 animate-pulse rounded bg-muted" />
                                </div>
                            </div>
                            <div className="space-y-2 pt-4">
                                <div className="h-3.5 w-full animate-pulse rounded bg-muted" />
                                <div className="h-3.5 w-5/6 animate-pulse rounded bg-muted" />
                            </div>
                        </div>
                    </div>

                    <div className="h-56 animate-pulse rounded-[1.75rem] bg-card/70" />
                    <div className="h-40 animate-pulse rounded-[1.75rem] bg-card/70" />
                </div>

                <div className="lg:col-span-4">
                    <div className="h-80 animate-pulse rounded-[2rem] bg-card/75" />
                </div>
            </div>
        </div>
    );
}