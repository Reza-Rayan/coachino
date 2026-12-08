export function PlansGridSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="flex h-[26rem] animate-pulse flex-col justify-between rounded-3xl border border-border/70 bg-card/70 p-6"
                >
                    <div className="space-y-4">
                        <div className="h-6 w-24 rounded-full bg-muted" />
                        <div className="h-6 w-3/4 rounded-xl bg-muted" />
                        <div className="h-20 w-full rounded-2xl bg-muted/80" />
                        <div className="space-y-2.5 pt-2">
                            <div className="h-4 w-5/6 rounded-lg bg-muted/70" />
                            <div className="h-4 w-4/6 rounded-lg bg-muted/70" />
                            <div className="h-4 w-3/4 rounded-lg bg-muted/70" />
                        </div>
                    </div>
                    <div className="h-11 w-full rounded-2xl bg-muted" />
                </div>
            ))}
        </div>
    );
}