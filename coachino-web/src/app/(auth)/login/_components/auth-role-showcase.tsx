'use client';

import {
    Activity,
    Award,
    CheckCircle2,
    Dumbbell,
    Flame,
    Sparkles,
    TrendingUp,
    Users,
} from 'lucide-react';
import { AUTH_PAGE_CONTENT } from '@/constants';
import type { AuthLoginRole } from '@/types/auth.types';
import { cn } from '@/lib/utils';

interface AuthRoleShowcaseProps {
    selectedRole: AuthLoginRole;
}

export function AuthRoleShowcase({ selectedRole }: AuthRoleShowcaseProps) {
    const isCoach = selectedRole === 'COACH';
    const data = AUTH_PAGE_CONTENT.roles[selectedRole].showcase;

    return (
        <div className="relative overflow-hidden rounded-[2.25rem] border border-border/80 bg-card/80 p-9 shadow-2xl shadow-black/[0.05] backdrop-blur-2xl transition-colors duration-500 xl:p-11 dark:shadow-black/45">
            {/* Dynamic Role Aura */}
            <div
                aria-hidden="true"
                className={cn(
                    'pointer-events-none absolute -top-24 -end-24 size-80 rounded-full blur-[120px] transition-all duration-700',
                    isCoach ? 'bg-secondary/22' : 'bg-primary/22',
                )}
            />
            <div
                aria-hidden="true"
                className={cn(
                    'pointer-events-none absolute -bottom-24 -start-24 size-72 rounded-full blur-[110px] transition-all duration-700',
                    isCoach ? 'bg-primary/14' : 'bg-secondary/14',
                )}
            />

            {/* Subtle Grid Pattern */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                    backgroundImage: `
            linear-gradient(to right, oklch(0.68 0.175 160 / 0.11) 1px, transparent 1px),
            linear-gradient(to bottom, oklch(0.68 0.175 160 / 0.11) 1px, transparent 1px)
          `,
                    backgroundSize: '32px 32px',
                }}
            />

            <div className="relative z-10">
                {/* Top Badge */}
                <span
                    className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors duration-300',
                        isCoach
                            ? 'border-secondary/35 bg-secondary/12 text-secondary'
                            : 'border-primary/35 bg-primary/12 text-primary',
                    )}
                >
          <Sparkles className="size-3.5" />
          <span>{data.badge}</span>
        </span>

                {/* Main Headline */}
                <h2 className="mt-5 text-3xl font-black leading-snug tracking-tight text-foreground">
                    {data.titlePrefix}{' '}
                    <span
                        className={cn(
                            'bg-clip-text text-transparent transition-all duration-500',
                            isCoach
                                ? 'bg-gradient-to-l from-secondary via-amber-400 to-primary'
                                : 'bg-gradient-to-l from-primary via-emerald-400 to-secondary',
                        )}
                    >
            {data.titleHighlight}
          </span>
                </h2>

                <p className="mt-3.5 text-sm leading-7 text-muted-foreground">
                    {data.subtitle}
                </p>

                {/* Live Floating Preview Widget */}
                <div className="mt-7 rounded-3xl border border-border/85 bg-background/85 p-5 shadow-xl backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                            <div
                                className={cn(
                                    'flex size-10 items-center justify-center rounded-xl transition-colors duration-300',
                                    isCoach
                                        ? 'bg-secondary/15 text-secondary'
                                        : 'bg-primary/15 text-primary',
                                )}
                            >
                                {isCoach ? (
                                    <Users className="size-5" />
                                ) : (
                                    <TrendingUp className="size-5" />
                                )}
                            </div>
                            <div>
                                <p className="text-xs font-black text-foreground">
                                    {data.cardTitle}
                                </p>
                                <p className="text-[11px] text-muted-foreground">
                                    همگام‌سازی لحظه‌ای با پنل کاربری
                                </p>
                            </div>
                        </div>

                        <span
                            className={cn(
                                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold',
                                isCoach
                                    ? 'bg-secondary/15 text-secondary'
                                    : 'bg-primary/15 text-primary',
                            )}
                        >
              <Flame className="size-3" />
                            {data.cardBadge}
            </span>
                    </div>

                    {/* 3 Live Metric Pills */}
                    <div className="mt-4 grid grid-cols-3 gap-2.5">
                        {data.metrics.map((metric) => (
                            <div
                                key={metric.label}
                                className="rounded-2xl border border-border/75 bg-card/85 p-3 text-center"
                            >
                                <p className="text-[10px] text-muted-foreground">
                                    {metric.label}
                                </p>
                                <p className="mt-1 text-xs font-black text-foreground">
                                    {metric.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Social Proof Quote Box */}
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-border/75 bg-background/65 p-4">
                    <div
                        className={cn(
                            'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl',
                            isCoach
                                ? 'bg-secondary/15 text-secondary'
                                : 'bg-primary/15 text-primary',
                        )}
                    >
                        {isCoach ? (
                            <Award className="size-4" />
                        ) : (
                            <Dumbbell className="size-4" />
                        )}
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                        {data.quote}
                    </p>
                </div>

                {/* Bottom Trust Strip */}
                <div className="mt-6 flex items-center justify-between border-t border-border/65 pt-4 text-[11px] font-semibold text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="size-3.5 text-primary" />
            احراز هویت دو مرحله‌ای پیامکی
          </span>
                    <span className="inline-flex items-center gap-1.5">
            <Activity className="size-3.5 text-secondary" />
            اتصال رمزنگاری‌شده
          </span>
                </div>
            </div>
        </div>
    );
}