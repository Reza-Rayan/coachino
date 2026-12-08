export function ScrollJourneySkeleton() {
    return (
        <section aria-hidden="true" className="py-24 sm:py-32">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="mx-auto flex max-w-xl flex-col items-center space-y-3">
                    <div className="h-6 w-36 animate-pulse rounded-full bg-muted" />
                    <div className="h-9 w-72 animate-pulse rounded-2xl bg-muted" />
                    <div className="h-4 w-full animate-pulse rounded-lg bg-muted" />
                </div>

                <div className="mt-20 space-y-24">
                    {Array.from({ length: 2 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2"
                        >
                            <div className="space-y-3">
                                <div className="size-12 animate-pulse rounded-2xl bg-muted" />
                                <div className="h-7 w-4/5 animate-pulse rounded-xl bg-muted" />
                                <div className="h-4 w-full animate-pulse rounded bg-muted" />
                                <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                            </div>
                            <div className="h-56 animate-pulse rounded-[1.75rem] border border-border/60 bg-card/60" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function PlatformOverviewSkeleton() {
    return (
        <section aria-hidden="true" className="py-16 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="space-y-3">
                    <div className="h-6 w-40 animate-pulse rounded-full bg-muted" />
                    <div className="h-8 w-64 animate-pulse rounded-xl bg-muted" />
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
                    <div className="h-52 animate-pulse rounded-[1.75rem] bg-card/60 md:col-span-4" />
                    <div className="h-52 animate-pulse rounded-[1.75rem] bg-card/60 md:col-span-2" />
                    <div className="h-48 animate-pulse rounded-[1.75rem] bg-card/60 md:col-span-3" />
                    <div className="h-48 animate-pulse rounded-[1.75rem] bg-card/60 md:col-span-3" />
                </div>
            </div>
        </section>
    );
}

export function FaqSectionSkeleton() {
    return (
        <section aria-hidden="true" className="pt-20 pb-12 sm:pt-28 sm:pb-16">
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <div className="mx-auto flex max-w-md flex-col items-center space-y-3">
                    <div className="h-6 w-36 animate-pulse rounded-full bg-muted" />
                    <div className="h-9 w-64 animate-pulse rounded-xl bg-muted" />
                </div>

                <div className="mt-10 space-y-3.5">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="h-16 animate-pulse rounded-2xl border border-border/60 bg-card/60"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}