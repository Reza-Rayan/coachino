export default function PublicLoading() {
    return (
        <div
            className="relative flex min-h-[calc(100dvh-5rem)] flex-col items-center justify-center overflow-hidden px-4">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute size-80 rounded-full bg-primary/12 blur-[120px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute size-64 translate-x-16 translate-y-12 rounded-full bg-secondary/10 blur-[110px]"
            />

            <div className="relative flex flex-col items-center">
                <div className="relative flex size-24 items-center justify-center">
          <span
              aria-hidden="true"
              className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary border-e-secondary [animation-duration:1.4s]"
          />
                    <span
                        aria-hidden="true"
                        className="absolute inset-2 animate-pulse rounded-full bg-primary/10"
                    />

                    <div
                        className="relative flex size-16 items-center justify-center rounded-2xl border border-border/80 bg-card/90 p-3.5 shadow-xl backdrop-blur-xl">
                        <img
                            src="/logos/coachino-icon-light.svg"
                            alt="کوچینو"
                            className="h-full w-full object-contain dark:hidden"
                        />
                        <img
                            src="/logos/coachino-icon-dark.svg"
                            alt="کوچینو"
                            className="hidden h-full w-full object-contain dark:block"
                        />
                    </div>
                </div>

                <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
                    <p className="text-sm font-black tracking-tight text-foreground">
                        در حال آماده‌سازی کوچینو...
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                        لطفاً چند لحظه شکیبا باشید
                    </p>
                </div>

                <div className="mt-4 h-1 w-36 overflow-hidden rounded-full bg-muted">
                    <div
                        className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-l from-primary to-secondary"/>
                </div>
            </div>
        </div>
    );
}