'use client';

import Link from 'next/link';
import {ArrowLeft, Sparkles, Users} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,} from '@/components/ui/carousel';
import {CoachCard, CoachCardSkeleton} from '@/components/shared/coach-card';
import {HOME_CONTENT} from '@/constants';
import {usePublicCoaches} from '@/hooks/users';

export function FeaturedCoachesSection() {
    const {data, isLoading, isError} = usePublicCoaches({
        page: 1,
        limit: 8,
    });

    const coaches = data?.items ?? [];
    const copy = HOME_CONTENT.featuredCoaches;

    return (
        <section id="coaches" className="relative overflow-x-clip py-16 sm:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 start-1/2 -z-10 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-[120px]"
            />

            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div
                            className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-semibold text-primary">
                            <Sparkles className="size-3.5"/>
                            <span>{copy.badge}</span>
                        </div>
                        <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                            {copy.title}
                        </h2>
                        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                            {copy.subtitle}
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        className="group hidden h-11 shrink-0 rounded-2xl border-border/85 bg-card/80 px-5 text-xs font-bold backdrop-blur-md hover:border-primary/40 hover:bg-primary/5 sm:inline-flex"
                        render={<Link href="/coaches"/>}
                    >
                        {copy.viewAllLabel}
                        <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                    </Button>
                </div>

                <div className="mt-10">
                    {isLoading ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {Array.from({length: 3}).map((_, idx) => (
                                <CoachCardSkeleton key={idx}/>
                            ))}
                        </div>
                    ) : isError || coaches.length === 0 ? (
                        <div
                            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 px-6 py-14 text-center backdrop-blur-md">
                            <div
                                className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <Users className="size-6"/>
                            </div>
                            <h3 className="mt-4 text-base font-bold text-foreground">
                                {copy.emptyState.title}
                            </h3>
                            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                                {copy.emptyState.description}
                            </p>
                            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                                <Button
                                    size="sm"
                                    className="rounded-xl px-5 text-xs font-bold"
                                    render={<Link href="/coaches"/>}
                                >
                                    {copy.emptyState.coachesPageCta}
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="rounded-xl px-5 text-xs font-semibold"
                                    render={<Link href="/login?role=coach"/>}
                                >
                                    {copy.emptyState.joinCoachCta}
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <Carousel
                            opts={{
                                align: 'start',
                                direction: 'rtl',
                                loop: coaches.length > 3,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="-ms-4">
                                {coaches.map((coach, index) => (
                                    <CarouselItem
                                        key={coach.coachProfileId ?? coach.slug ?? index}
                                        className="ps-4 basis-full md:basis-1/2 lg:basis-1/3"
                                    >
                                        <CoachCard coach={coach}/>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            {coaches.length > 3 && (
                                <div className="mt-6 flex items-center justify-end gap-2">
                                    <CarouselPrevious
                                        className="static translate-y-0 rounded-xl border-border/80 bg-card/85 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"/>
                                    <CarouselNext
                                        className="static translate-y-0 rounded-xl border-border/80 bg-card/85 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"/>
                                </div>
                            )}
                        </Carousel>
                    )}
                </div>

                <div className="mt-8 flex justify-center sm:hidden">
                    <Button
                        variant="outline"
                        className="h-11 w-full rounded-2xl border-border/85 bg-card/80 text-xs font-bold"
                        render={<Link href="/coaches"/>}
                    >
                        {copy.viewAllLabel}
                        <ArrowLeft className="size-4"/>
                    </Button>
                </div>
            </div>
        </section>
    );
}