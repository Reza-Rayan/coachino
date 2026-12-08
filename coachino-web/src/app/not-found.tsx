import type { Metadata } from 'next';
import Link from 'next/link';
import {
    ArrowLeft,
    Compass,
    Dumbbell,
    Home,
    Sparkles,
    Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NOT_FOUND_CONTENT } from '@/constants';

export const metadata: Metadata = {
    title: NOT_FOUND_CONTENT.meta.title,
    description: NOT_FOUND_CONTENT.meta.description,
};

export default function NotFoundPage() {
    const copy = NOT_FOUND_CONTENT;

    return (
        <main className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
            {/* Ambient Background Glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 start-1/4 -z-10 size-96 rounded-full bg-primary/14 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 end-1/4 -z-10 size-80 rounded-full bg-secondary/12 blur-[130px]"
            />

            {/* Subtle Checkered Grid Pattern */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-35"
                style={{
                    backgroundImage: `
            linear-gradient(to right, oklch(0.68 0.175 160 / 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, oklch(0.68 0.175 160 / 0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '36px 36px',
                }}
            />

            <div className="relative w-full max-w-2xl">
                {/* Main Glass Card */}
                <div className="relative overflow-hidden rounded-[2.25rem] border border-border/80 bg-card/85 px-6 py-10 text-center shadow-2xl shadow-black/[0.05] backdrop-blur-2xl sm:px-12 sm:py-14 dark:shadow-black/45">
                    {/* Top Gradient Accent Line */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-primary via-emerald-400 to-secondary"
                    />

                    {/* Top Status Badge */}
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-3.5 py-1.5 text-xs font-bold text-secondary">
                        <Compass className="size-3.5" />
                        <span>{copy.badge}</span>
                    </div>

                    {/* 404 Hero Typography with Center Logo Medallion */}
                    <div
                        dir="ltr"
                        className="relative my-6 flex items-center justify-center select-none"
                    >
            <span className="bg-gradient-to-b from-foreground via-foreground/85 to-muted-foreground/30 bg-clip-text font-mono text-7xl font-black tracking-tighter text-transparent sm:text-9xl">
              4
            </span>

                        <div className="relative mx-2 flex size-20 items-center justify-center rounded-full border-2 border-primary/40 bg-background/90 p-4 shadow-[0_0_35px_oklch(0.68_0.175_160_/_0.25)] sm:mx-3 sm:size-28 sm:p-5">
              <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-ping rounded-full border border-primary/25 [animation-duration:2.8s]"
              />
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

                        <span className="bg-gradient-to-b from-foreground via-foreground/85 to-muted-foreground/30 bg-clip-text font-mono text-7xl font-black tracking-tighter text-transparent sm:text-9xl">
              4
            </span>
                    </div>

                    {/* Heading & Description */}
                    <h1 className="text-xl font-black leading-snug tracking-tight text-foreground sm:text-3xl">
                        {copy.titlePrefix}{' '}
                        <span className="bg-gradient-to-l from-primary via-emerald-400 to-secondary bg-clip-text text-transparent">
              {copy.titleHighlight}
            </span>
                    </h1>

                    <p className="mx-auto mt-3 max-w-lg text-xs leading-7 text-muted-foreground sm:text-sm">
                        {copy.description}
                    </p>

                    {/* Primary & Secondary CTA Buttons */}
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button
                            size="lg"
                            className="group h-12 w-full rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/25 sm:w-auto"
                            render={<Link href={copy.actions.homeHref} />}
                        >
                            <Home className="size-4" />
                            <span>{copy.actions.homeLabel}</span>
                            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="h-12 w-full rounded-2xl border-border/85 bg-background/75 px-6 text-xs font-bold backdrop-blur-md hover:border-secondary/50 hover:text-secondary sm:w-auto"
                            render={<Link href={copy.actions.coachesHref} />}
                        >
                            <Users className="size-4 text-secondary" />
                            <span>{copy.actions.coachesLabel}</span>
                        </Button>
                    </div>

                    {/* Quick Navigation Strip */}
                    <div className="mt-9 border-t border-border/65 pt-6">
                        <p className="text-[11px] font-semibold text-muted-foreground">
                            {copy.quickLinksTitle}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                            {copy.quickLinks.map((link, idx) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-border/75 bg-background/70 px-3 py-1.5 text-[11px] font-bold text-foreground transition-all hover:border-primary/45 hover:text-primary"
                                >
                                    {idx === 0 ? (
                                        <Dumbbell className="size-3 text-primary" />
                                    ) : (
                                        <Sparkles className="size-3 text-secondary" />
                                    )}
                                    <span>{link.label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}