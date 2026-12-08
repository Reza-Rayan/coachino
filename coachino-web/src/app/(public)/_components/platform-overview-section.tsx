'use client';

import Link from 'next/link';
import {
    Activity,
    ArrowLeft,
    Award,
    Bot,
    CheckCircle2,
    Dumbbell,
    Flame,
    LineChart,
    MessageSquareText,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HOME_CONTENT } from '@/constants';

export function PlatformOverviewSection() {
    const copy = HOME_CONTENT.platformOverview;

    return (
        <section
            id="features"
            className="relative overflow-x-clip py-16 sm:py-24"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/4 -start-24 -z-10 size-96 rounded-full bg-primary/10 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/4 -end-24 -z-10 size-96 rounded-full bg-secondary/10 blur-[130px]"
            />

            <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
                            <Sparkles className="size-3.5" />
                            <span>{copy.badge}</span>
                        </div>
                        <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                            {copy.title}
                        </h2>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                            {copy.subtitle}
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        className="group hidden h-11 shrink-0 rounded-2xl border-border/85 bg-card/80 px-5 text-xs font-bold backdrop-blur-md hover:border-primary/40 hover:bg-primary/5 sm:inline-flex"
                        render={<Link href="/features" />}
                    >
                        {copy.viewFeaturesLabel}
                        <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                    </Button>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/85 p-6 shadow-xl shadow-black/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 dark:shadow-black/30 md:col-span-4">
                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                            <div className="max-w-md">
                                <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/25">
                                    <Bot className="size-5" />
                                </div>
                                <h3 className="mt-4 text-lg font-black text-foreground">
                                    {copy.cards.aiAssistant.title}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                    {copy.cards.aiAssistant.description}
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-xl border border-primary/20 bg-primary/8 px-2.5 py-1 text-[11px] font-semibold text-primary">
                    <Flame className="size-3" />
                      {copy.cards.aiAssistant.tags[0]}
                  </span>
                                    <span className="inline-flex items-center gap-1 rounded-xl border border-border/75 bg-background/70 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    {copy.cards.aiAssistant.tags[1]}
                  </span>
                                </div>
                            </div>

                            <div className="w-full shrink-0 rounded-2xl border border-border/80 bg-background/85 p-4 shadow-inner lg:w-64">
                                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-foreground">
                    {copy.cards.aiAssistant.widget.title}
                  </span>
                                    <span className="rounded-lg bg-primary/15 px-2 py-0.5 text-[10px] font-bold text-primary">
                    {copy.cards.aiAssistant.widget.calories}
                  </span>
                                </div>

                                <div className="mt-3.5 space-y-2.5">
                                    <div>
                                        <div className="flex justify-between text-[11px]">
                      <span className="text-muted-foreground">
                        {copy.cards.aiAssistant.widget.proteinLabel}
                      </span>
                                            <span className="font-bold text-foreground">
                        {copy.cards.aiAssistant.widget.proteinValue}
                      </span>
                                        </div>
                                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                            <div className="h-full w-4/5 rounded-full bg-primary" />
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex justify-between text-[11px]">
                      <span className="text-muted-foreground">
                        {copy.cards.aiAssistant.widget.carbsLabel}
                      </span>
                                            <span className="font-bold text-foreground">
                        {copy.cards.aiAssistant.widget.carbsValue}
                      </span>
                                        </div>
                                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                                            <div className="h-full w-2/3 rounded-full bg-secondary" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/85 p-6 shadow-xl shadow-black/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-secondary/45 dark:shadow-black/30 md:col-span-2">
                        <div>
                            <div className="flex items-center justify-between">
                                <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-secondary/12 text-secondary ring-1 ring-secondary/25">
                                    <LineChart className="size-5" />
                                </div>
                                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-500">
                  {copy.cards.analytics.badge}
                </span>
                            </div>

                            <h3 className="mt-4 text-base font-black text-foreground">
                                {copy.cards.analytics.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                {copy.cards.analytics.description}
                            </p>
                        </div>

                        <div className="mt-5 flex h-14 items-end gap-2 rounded-2xl border border-border/65 bg-background/60 px-3.5 py-2.5">
                            {copy.cards.analytics.chartBars.map((val, idx) => (
                                <div
                                    key={idx}
                                    style={{ height: `${val}%` }}
                                    className={`flex-1 rounded-t-md transition-all duration-500 ${
                                        idx === 5
                                            ? 'bg-secondary shadow-sm shadow-secondary/40'
                                            : 'bg-primary/35 group-hover:bg-primary/60'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/85 p-6 shadow-xl shadow-black/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 dark:shadow-black/30 md:col-span-3">
                        <div>
                            <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/25">
                                <Dumbbell className="size-5" />
                            </div>
                            <h3 className="mt-4 text-base font-black text-foreground">
                                {copy.cards.interactivePrograms.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                {copy.cards.interactivePrograms.description}
                            </p>
                        </div>

                        <div className="mt-5 space-y-2">
                            {copy.cards.interactivePrograms.tasks.map((task) => (
                                <div
                                    key={task.title}
                                    className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 px-3 py-2 text-xs"
                                >
                  <span
                      className={`flex items-center gap-2 font-medium ${
                          task.completed ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                  >
                    {task.completed ? (
                        <CheckCircle2 className="size-4 text-primary" />
                    ) : (
                        <Activity className="size-4 text-secondary" />
                    )}
                      {task.title}
                  </span>
                                    <span
                                        className={`text-[11px] ${
                                            task.completed
                                                ? 'font-bold text-primary'
                                                : 'text-muted-foreground'
                                        }`}
                                    >
                    {task.status}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/85 p-6 shadow-xl shadow-black/[0.03] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-secondary/45 dark:shadow-black/30 md:col-span-3">
                        <div>
                            <div className="inline-flex size-11 items-center justify-center rounded-2xl bg-secondary/12 text-secondary ring-1 ring-secondary/25">
                                <MessageSquareText className="size-5" />
                            </div>
                            <h3 className="mt-4 text-base font-black text-foreground">
                                {copy.cards.communication.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                {copy.cards.communication.description}
                            </p>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                            <div className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/70 p-3">
                                <ShieldCheck className="size-5 shrink-0 text-primary" />
                                <div>
                                    <p className="text-xs font-bold text-foreground">
                                        {copy.cards.communication.badges[0].title}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground">
                                        {copy.cards.communication.badges[0].subtitle}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-background/70 p-3">
                                <Award className="size-5 shrink-0 text-secondary" />
                                <div>
                                    <p className="text-xs font-bold text-foreground">
                                        {copy.cards.communication.badges[1].title}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground">
                                        {copy.cards.communication.badges[1].subtitle}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-primary/25 bg-gradient-to-l from-card via-card/95 to-primary/10 p-6 shadow-2xl shadow-black/[0.05] sm:p-10 dark:shadow-black/40">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-20 -end-20 size-72 rounded-full bg-secondary/15 blur-3xl"
                    />

                    <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                        <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                <Users className="size-3.5" />
                  {copy.ctaBanner.badge}
              </span>
                            <h3 className="mt-3 text-xl font-black tracking-tight text-foreground sm:text-2xl">
                                {copy.ctaBanner.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                {copy.ctaBanner.description}
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <Button
                                size="lg"
                                className="group h-12 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/25"
                                render={<Link href={copy.ctaBanner.athleteCtaHref} />}
                            >
                                {copy.ctaBanner.athleteCtaLabel}
                                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                            </Button>

                            <Button
                                variant="secondary"
                                size="lg"
                                className="group h-12 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-secondary/20"
                                render={<Link href={copy.ctaBanner.coachCtaHref} />}
                            >
                                {copy.ctaBanner.coachCtaLabel}
                                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}