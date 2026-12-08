'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    ChevronDown,
    HelpCircle,
    MessageCircleQuestion,
    Sparkles,
    UserCheck,
    Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FAQ_ITEMS, HOME_CONTENT, type FaqCategory } from '@/constants';
import { cn } from '@/lib/utils';

const CATEGORY_ICONS: Record<FaqCategory, typeof Sparkles> = {
    all: Sparkles,
    athletes: Users,
    coaches: UserCheck,
};

export function FaqSection() {
    const copy = HOME_CONTENT.faq;
    const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
    const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

    const filteredFaqs =
        activeCategory === 'all'
            ? FAQ_ITEMS
            : FAQ_ITEMS.filter((item) => item.category === activeCategory);

    const toggleItem = (id: string) => {
        setOpenId((prev) => (prev === id ? '' : id));
    };

    return (
        <section
            id="faq"
            className="relative isolate overflow-x-clip pt-20 pb-8 sm:pt-28 sm:pb-10"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                    maskImage:
                        'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
                    WebkitMaskImage:
                        'linear-gradient(to bottom, transparent 0%, black 18%, black 100%)',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/[0.07] to-background" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,oklch(0.68_0.175_160_/_0.14),transparent_80%)]" />

                <div
                    className="absolute inset-0 opacity-65 dark:opacity-50"
                    style={{
                        backgroundImage: `
              linear-gradient(to right, oklch(0.68 0.175 160 / 0.11) 1px, transparent 1px),
              linear-gradient(to bottom, oklch(0.68 0.175 160 / 0.11) 1px, transparent 1px)
            `,
                        backgroundSize: '36px 36px',
                    }}
                />
            </div>

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <div className="text-center">
                    <div className="mx-auto mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-background/80 px-3.5 py-1.5 text-xs font-bold text-primary shadow-xs backdrop-blur-md">
                        <HelpCircle className="size-3.5" />
                        <span>{copy.badge}</span>
                    </div>

                    <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-4xl">
                        {copy.titlePrefix}{' '}
                        <span className="bg-gradient-to-l from-primary via-emerald-400 to-secondary bg-clip-text text-transparent">
              {copy.brandName}
            </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {copy.subtitle}
                    </p>

                    <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-border/80 bg-card/85 p-1.5 shadow-sm backdrop-blur-xl">
                        {copy.categories.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.id];
                            const isActive = activeCategory === cat.id;

                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={cn(
                                        'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200',
                                        isActive
                                            ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/25'
                                            : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                                    )}
                                >
                                    <Icon className="size-3.5" />
                                    <span>{cat.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-9 space-y-3.5">
                    {filteredFaqs.map((item) => {
                        const isOpen = openId === item.id;

                        return (
                            <div
                                key={item.id}
                                className={cn(
                                    'overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-xl',
                                    isOpen
                                        ? 'border-primary/45 bg-card/95 shadow-lg shadow-primary/5'
                                        : 'border-border/80 bg-card/80 hover:border-primary/25 hover:bg-card/90',
                                )}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggleItem(item.id)}
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-start sm:px-6"
                                >
                                    <div className="flex items-center gap-3">
                    <span
                        className={cn(
                            'flex size-8 shrink-0 items-center justify-center rounded-xl border text-xs font-black transition-colors',
                            isOpen
                                ? 'border-primary/30 bg-primary/15 text-primary'
                                : 'border-border/75 bg-background/70 text-muted-foreground',
                        )}
                    >
                      <MessageCircleQuestion className="size-4" />
                    </span>

                                        <span className="text-sm font-extrabold leading-snug text-foreground sm:text-[15px]">
                      {item.question}
                    </span>
                                    </div>

                                    <span
                                        className={cn(
                                            'flex size-8 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background/70 text-muted-foreground transition-all duration-300',
                                            isOpen &&
                                            'rotate-180 border-secondary/35 bg-secondary/15 text-secondary',
                                        )}
                                    >
                    <ChevronDown className="size-4" />
                  </span>
                                </button>

                                <div
                                    className={cn(
                                        'grid transition-all duration-300 ease-out',
                                        isOpen
                                            ? 'grid-rows-[1fr] opacity-100'
                                            : 'grid-rows-[0fr] opacity-0',
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <div className="border-t border-border/50 px-5 pt-3.5 pb-5 text-xs leading-7 text-muted-foreground sm:px-6 sm:ps-17 sm:text-[13px]">
                                            {item.answer}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card/85 px-5 py-4 text-center shadow-sm backdrop-blur-xl sm:flex-row sm:text-start">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                            <Sparkles className="size-5" />
                        </div>
                        <div>
                            <p className="text-xs font-extrabold text-foreground sm:text-sm">
                                {copy.supportBar.title}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                                {copy.supportBar.subtitle}
                            </p>
                        </div>
                    </div>

                    <Button
                        variant="secondary"
                        size="sm"
                        className="group h-10 shrink-0 rounded-xl px-4 text-xs font-bold shadow-sm shadow-secondary/20"
                        render={<Link href={copy.supportBar.ctaHref} />}
                    >
                        {copy.supportBar.ctaLabel}
                        <ArrowLeft className="size-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
                    </Button>
                </div>
            </div>
        </section>
    );
}