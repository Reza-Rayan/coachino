'use client';

import {useEffect} from 'react';
import {ERROR_PAGE_CONTENT} from '@/constants';

interface GlobalErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function GlobalError({error, reset}: GlobalErrorProps) {
    useEffect(() => {
        console.error('[Coachino Global Error]:', error);
    }, [error]);

    const copy = ERROR_PAGE_CONTENT;

    return (
        <html lang="fa" dir="rtl" className="dark">
        <body className="flex min-h-dvh items-center justify-center bg-[#090d11] px-4 text-white antialiased">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#11171e] p-8 text-center shadow-2xl">
          <span
              className="inline-block rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
            {copy.badge}
          </span>

            <h1 className="mt-4 text-xl font-black">
                {copy.titlePrefix} {copy.titleHighlight}
            </h1>

            <p className="mt-2.5 text-xs leading-6 text-white/70">
                {copy.description}
            </p>

            {error.digest && (
                <p className="mt-4 rounded-xl bg-white/5 px-3 py-2 text-[11px] text-white/60">
                    {copy.digestLabel}{' '}
                    <code dir="ltr" className="font-mono font-bold text-white">
                        {error.digest}
                    </code>
                </p>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                <button
                    type="button"
                    onClick={() => reset()}
                    className="h-11 rounded-2xl bg-emerald-500 px-6 text-xs font-bold text-black transition hover:bg-emerald-400"
                >
                    {copy.actions.retryLabel}
                </button>

                <a
                    href={copy.actions.homeHref}
                    className="inline-flex h-11 items-center justify-center rounded-2xl border border-white/15 px-6 text-xs font-bold text-white transition hover:bg-white/5"
                >
                    {copy.actions.homeLabel}
                </a>
            </div>
        </div>
        </body>
        </html>
    );
}