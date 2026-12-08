import Link from 'next/link';
import {ArrowLeft, Sparkles} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {ABOUT_PAGE_CONTENT} from '@/constants';

export function AboutHero() {
    const {hero, stats} = ABOUT_PAGE_CONTENT;

    return (
        <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div
                    className="absolute -top-24 start-1/2 size-[34rem] -translate-x-1/2 rounded-full bg-primary/12 blur-[150px]"/>
                <div className="absolute top-32 end-1/4 size-[24rem] rounded-full bg-secondary/10 blur-[140px]"/>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
          <span
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
            <Sparkles className="size-3.5"/>
              {hero.badge}
          </span>

                    <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
                        {hero.titlePrefix}{' '}
                        <span className="coachino-gradient-text">{hero.titleHighlight}</span>
                    </h1>

                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-base">
                        {hero.subtitle}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                        <Button
                            size="lg"
                            className="group h-11 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/20"
                            render={<Link href={hero.primaryCta.href}/>}
                        >
                            <span>{hero.primaryCta.label}</span>
                            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                        </Button>

                        <Button
                            size="lg"
                            variant="outline"
                            className="h-11 rounded-2xl px-6 text-xs font-bold"
                            render={<Link href={hero.secondaryCta.href}/>}
                        >
                            {hero.secondaryCta.label}
                        </Button>
                    </div>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-border/75 bg-card/80 p-5 text-start backdrop-blur-xl transition-colors hover:border-primary/40"
                        >
                            <p className="text-2xl font-black text-primary sm:text-3xl">
                                {stat.value}
                            </p>
                            <p className="mt-1.5 text-xs font-black text-foreground">
                                {stat.label}
                            </p>
                            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                                {stat.hint}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}