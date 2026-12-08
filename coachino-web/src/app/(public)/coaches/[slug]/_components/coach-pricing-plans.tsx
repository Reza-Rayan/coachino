'use client';

import {
    CalendarDays,
    CheckCircle2,
    Dumbbell,
    Flame,
    Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COACH_PROFILE_CONTENT } from '@/constants';
import { cn } from '@/lib/utils';
import type { PricingPlan } from '@/types/user.types';

interface CoachPricingPlansProps {
    plans: PricingPlan[];
    selectedPlanIndex: number;
    onSelectPlan: (index: number) => void;
}

export function CoachPricingPlans({
                                      plans,
                                      selectedPlanIndex,
                                      onSelectPlan,
                                  }: CoachPricingPlansProps) {
    const copy = COACH_PROFILE_CONTENT.plans;

    return (
        <section className="space-y-5">
            <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
                    <Sparkles className="size-3.5" />
                    <span>{copy.badge}</span>
                </div>
                <h2 className="mt-2.5 text-xl font-black tracking-tight text-foreground sm:text-2xl">
                    {copy.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {copy.subtitle}
                </p>
            </div>

            {plans.length === 0 ? (
                <div className="relative overflow-hidden rounded-[1.75rem] border border-primary/30 bg-card/90 p-6 shadow-xl shadow-black/[0.03] backdrop-blur-xl sm:p-7 dark:shadow-black/30">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3.5">
                            <div className="coachino-gradient flex size-12 shrink-0 items-center justify-center rounded-2xl text-primary-foreground shadow-md">
                                <Dumbbell className="size-6" />
                            </div>
                            <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                  {copy.emptyState.badge}
                </span>
                                <h3 className="mt-2 text-base font-black text-foreground sm:text-lg">
                                    {copy.emptyState.title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                    {copy.emptyState.description}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border/65 pt-5 sm:grid-cols-3">
                        {copy.emptyState.includedServices.map((service) => (
                            <div
                                key={service}
                                className="flex items-start gap-2 rounded-xl border border-border/75 bg-background/70 p-3 text-xs font-medium text-foreground"
                            >
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                                <span className="leading-relaxed">{service}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {plans.map((plan, idx) => {
                        const isSelected = selectedPlanIndex === idx;
                        const numericPrice = Number(plan.priceToman);
                        const hasValidPrice = !Number.isNaN(numericPrice) && numericPrice > 0;
                        const features =
                            Array.isArray(plan.features) && plan.features.length > 0
                                ? plan.features
                                : copy.defaultFeatures;

                        return (
                            <div
                                key={plan.id ?? `${plan.title}-${idx}`}
                                onClick={() => onSelectPlan(idx)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        onSelectPlan(idx);
                                    }
                                }}
                                className={cn(
                                    'group relative flex cursor-pointer flex-col justify-between rounded-[1.75rem] border p-5 transition-all duration-300 backdrop-blur-xl sm:p-6',
                                    isSelected
                                        ? 'border-primary bg-card shadow-xl shadow-primary/10 ring-2 ring-primary/25'
                                        : 'border-border/80 bg-card/80 hover:border-primary/40 hover:bg-card',
                                )}
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-2">
                      <span
                          className={cn(
                              'flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors',
                              isSelected
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-primary/10 text-primary',
                          )}
                      >
                        <Flame className="size-4.5" />
                      </span>
                                            <div>
                                                <h3 className="text-base font-black text-foreground">
                                                    {plan.title}
                                                </h3>
                                                {plan.durationDays && (
                                                    <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                            <CalendarDays className="size-3 text-secondary" />
                            دوره {Number(plan.durationDays).toLocaleString('fa-IR')}{' '}
                                                        {copy.durationUnit}
                          </span>
                                                )}
                                            </div>
                                        </div>

                                        {isSelected && (
                                            <span className="shrink-0 rounded-full bg-primary/15 px-2.5 py-1 text-[11px] font-bold text-primary">
                        {copy.selectedBadge}
                      </span>
                                        )}
                                    </div>

                                    {plan.description && (
                                        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                                            {plan.description}
                                        </p>
                                    )}

                                    <div className="mt-4 rounded-2xl border border-border/70 bg-background/70 px-4 py-3">
                                        {hasValidPrice ? (
                                            <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black tracking-tight text-foreground">
                          {numericPrice.toLocaleString('fa-IR')}
                        </span>
                                                <span className="text-xs font-semibold text-muted-foreground">
                          {copy.currency}
                        </span>
                                            </div>
                                        ) : (
                                            <span className="text-sm font-bold text-foreground">
                        توافقی / تماس با مربی
                      </span>
                                        )}
                                    </div>

                                    <ul className="mt-4 space-y-2">
                                        {features.map((feat, fIdx) => (
                                            <li
                                                key={fIdx}
                                                className="flex items-start gap-2 text-xs text-muted-foreground"
                                            >
                                                <CheckCircle2
                                                    className={cn(
                                                        'mt-0.5 size-3.5 shrink-0',
                                                        isSelected ? 'text-primary' : 'text-muted-foreground',
                                                    )}
                                                />
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-6 pt-2">
                                    <Button
                                        type="button"
                                        variant={isSelected ? 'default' : 'outline'}
                                        className="h-10 w-full rounded-xl text-xs font-bold"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onSelectPlan(idx);
                                        }}
                                    >
                                        {isSelected ? copy.selectedBadge : copy.selectButtonLabel}
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}