'use client';

import {useEffect} from 'react';
import Link from 'next/link';
import {AlertTriangle, ArrowLeft, Home, RotateCcw, ShieldAlert,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {ERROR_PAGE_CONTENT} from '@/constants';

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorPage({error, reset}: ErrorPageProps) {
    useEffect(() => {
        console.error('[Coachino Runtime Error]:', error);
    }, [error]);

    const copy = ERROR_PAGE_CONTENT;

    return (
        <main
            className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6">
            {/* Ambient Background Glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 start-1/4 -z-10 size-96 rounded-full bg-destructive/12 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 end-1/4 -z-10 size-80 rounded-full bg-secondary/12 blur-[130px]"
            />

            {/* Subtle Grid Pattern */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-30"
                style={{
                    backgroundImage: `
            linear-gradient(to right, oklch(0.68 0.175 160 / 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, oklch(0.68 0.175 160 / 0.08) 1px, transparent 1px)
          `,
                    backgroundSize: '36px 36px',
                }}
            />

            <div className="relative w-full max-w-xl">
                <div
                    className="relative overflow-hidden rounded-[2.25rem] border border-destructive/30 bg-card/90 px-6 py-10 text-center shadow-2xl shadow-black/[0.05] backdrop-blur-2xl sm:px-11 sm:py-14 dark:shadow-black/45">
                    {/* Top Accent Bar */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-destructive via-secondary to-primary"
                    />

                    {/* Status Badge */}
                    <div
                        className="inline-flex items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/10 px-3.5 py-1.5 text-xs font-bold text-destructive">
                        <ShieldAlert className="size-3.5"/>
                        <span>{copy.badge}</span>
                    </div>

                    {/* Center Error Emblem */}
                    <div
                        className="relative mx-auto my-6 flex size-22 items-center justify-center rounded-3xl border border-destructive/30 bg-destructive/10 text-destructive shadow-[0_0_35px_oklch(0.65_0.2_25_/_0.2)] sm:size-24">
                        <AlertTriangle className="size-10 sm:size-11"/>
                    </div>

                    {/* Title & Description */}
                    <h1 className="text-xl font-black leading-snug tracking-tight text-foreground sm:text-3xl">
                        {copy.titlePrefix}{' '}
                        <span
                            className="bg-gradient-to-l from-destructive via-secondary to-primary bg-clip-text text-transparent">
              {copy.titleHighlight}
            </span>
                    </h1>

                    <p className="mx-auto mt-3 max-w-md text-xs leading-7 text-muted-foreground sm:text-sm">
                        {copy.description}
                    </p>

                    {/* Error Digest Box (if provided by Next.js) */}
                    {error.digest && (
                        <div
                            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border/80 bg-background/80 px-3.5 py-2 text-[11px] text-muted-foreground">
                            <span>{copy.digestLabel}</span>
                            <code
                                dir="ltr"
                                className="font-mono font-bold text-foreground select-all"
                            >
                                {error.digest}
                            </code>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button
                            type="button"
                            size="lg"
                            onClick={() => reset()}
                            className="group h-12 w-full rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/25 sm:w-auto"
                        >
                            <RotateCcw className="size-4 transition-transform duration-300 group-hover:-rotate-180"/>
                            <span>{copy.actions.retryLabel}</span>
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="group h-12 w-full rounded-2xl border-border/85 bg-background/75 px-6 text-xs font-bold backdrop-blur-md hover:border-primary/45 hover:text-primary sm:w-auto"
                            render={<Link href={copy.actions.homeHref}/>}
                        >
                            <Home className="size-4"/>
                            <span>{copy.actions.homeLabel}</span>
                            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                        </Button>
                    </div>

                    <p className="mt-7 border-t border-border/65 pt-5 text-[11px] text-muted-foreground/80">
                        {copy.supportNote}
                    </p>
                </div>
            </div>
        </main>
    );
}