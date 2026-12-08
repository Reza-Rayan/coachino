import {BadgeCheck, Dumbbell, ShieldCheck, Sparkles} from 'lucide-react';
import {COACHES_PAGE_CONTENT} from '@/constants';

export function CoachesHero() {
    const copy = COACHES_PAGE_CONTENT.hero;

    return (
        <section className="relative isolate overflow-hidden pt-10 pb-8 sm:pt-14 sm:pb-10">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 start-1/4 -z-10 size-80 rounded-full bg-primary/12 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 end-1/4 -z-10 size-72 rounded-full bg-secondary/10 blur-[120px]"
            />

            <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
                <div
                    className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card/85 px-3.5 py-1.5 text-xs font-bold text-primary shadow-xs backdrop-blur-md">
                    <Sparkles className="size-3.5"/>
                    <span>{copy.badge}</span>
                </div>

                <h1 className="mt-4 text-2xl font-black tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
                    {copy.titlePrefix}{' '}
                    <span
                        className="bg-gradient-to-l from-primary via-emerald-400 to-secondary bg-clip-text text-transparent">
            {copy.titleHighlight}
          </span>
                </h1>

                <p className="mx-auto mt-3.5 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {copy.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          <span
              className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card/80 px-3 py-1.5 text-[11px] font-semibold text-foreground backdrop-blur-md">
            <ShieldCheck className="size-3.5 text-primary"/>
              {copy.stats.verifiedLabel}
          </span>
                    <span
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card/80 px-3 py-1.5 text-[11px] font-semibold text-foreground backdrop-blur-md">
            <Dumbbell className="size-3.5 text-secondary"/>
                        {copy.stats.plansLabel}
          </span>
                    <span
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card/80 px-3 py-1.5 text-[11px] font-semibold text-foreground backdrop-blur-md">
            <BadgeCheck className="size-3.5 text-primary"/>
                        {copy.stats.supportLabel}
          </span>
                </div>
            </div>
        </section>
    );
}