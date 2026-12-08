import Link from 'next/link';
import {
    ArrowLeft,
    ArrowUpRight,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FOOTER_CONTENT } from '@/constants';

function InstagramIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
    );
}

function TelegramIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="m22 2-7 20-4-9-9-4Z" />
            <path d="M22 2 11 13" />
        </svg>
    );
}

export function PublicFooter() {
    return (
        <footer className="relative isolate overflow-hidden border-t border-border/75 bg-card/65 backdrop-blur-xl">
            <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-l from-transparent via-primary/50 to-transparent"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 start-10 -z-10 size-72 rounded-full bg-primary/10 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 end-10 -z-10 size-72 rounded-full bg-secondary/10 blur-3xl"
            />

            <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 lg:pt-14 lg:pb-10">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <img
                                src="/logos/coachino-logo-light.svg"
                                alt={FOOTER_CONTENT.brand.name}
                                className="h-9 w-auto object-contain dark:hidden"
                            />
                            <img
                                src="/logos/coachino-logo-dark.svg"
                                alt={FOOTER_CONTENT.brand.name}
                                className="hidden h-9 w-auto object-contain dark:block"
                            />
                        </Link>

                        <p className="mt-4 max-w-sm text-xs leading-7 text-muted-foreground">
                            {FOOTER_CONTENT.brand.tagline}
                        </p>

                        <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/8 px-3 py-2 text-[11px] font-bold text-primary">
                            <ShieldCheck className="size-4 shrink-0" />
                            <span>{FOOTER_CONTENT.brand.trustBadge}</span>
                        </div>

                        <div className="mt-5 flex items-center gap-2.5">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="اینستاگرام کوچینو"
                                className="flex size-9 items-center justify-center rounded-xl border border-border/80 bg-background/80 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-secondary/50 hover:text-secondary"
                            >
                                <InstagramIcon className="size-4" />
                            </a>
                            <a
                                href="https://t.me"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="تلگرام کوچینو"
                                className="flex size-9 items-center justify-center rounded-xl border border-border/80 bg-background/80 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                            >
                                <TelegramIcon className="size-4" />
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
                        {FOOTER_CONTENT.columns.map((column) => (
                            <div key={column.title}>
                                <h3 className="text-xs font-black tracking-tight text-foreground sm:text-sm">
                                    {column.title}
                                </h3>
                                <ul className="mt-4 space-y-2.5">
                                    {column.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="group inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary"
                                            >
                                                <span>{link.label}</span>
                                                <ArrowUpRight className="size-3 opacity-0 transition-all duration-200 group-hover:opacity-100" />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-3">
                        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-background/75 p-5 shadow-lg shadow-black/[0.03] backdrop-blur-xl dark:shadow-black/30">
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary/15 px-2.5 py-0.5 text-[11px] font-bold text-secondary">
                <Sparkles className="size-3" />
                  {FOOTER_CONTENT.ctaBox.badge}
              </span>

                            <h4 className="mt-3 text-sm font-black leading-snug text-foreground">
                                {FOOTER_CONTENT.ctaBox.title}
                            </h4>

                            <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                                {FOOTER_CONTENT.ctaBox.description}
                            </p>

                            <div className="mt-4 flex flex-col gap-2">
                                <Button
                                    size="sm"
                                    className="group h-9 w-full rounded-xl text-xs font-bold shadow-sm shadow-primary/20"
                                    render={<Link href={FOOTER_CONTENT.ctaBox.primaryAction.href} />}
                                >
                                    {FOOTER_CONTENT.ctaBox.primaryAction.label}
                                    <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                                </Button>

                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="h-9 w-full rounded-xl text-xs font-bold shadow-xs shadow-secondary/15"
                                    render={<Link href={FOOTER_CONTENT.ctaBox.secondaryAction.href} />}
                                >
                                    {FOOTER_CONTENT.ctaBox.secondaryAction.label}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/65 pt-6 text-center text-[11px] text-muted-foreground sm:flex-row sm:text-start">
                    <p>{FOOTER_CONTENT.bottomBar.copyright}</p>
                    <p className="font-medium text-muted-foreground/80">
                        {FOOTER_CONTENT.bottomBar.madeWithLove}
                    </p>
                </div>
            </div>
        </footer>
    );
}