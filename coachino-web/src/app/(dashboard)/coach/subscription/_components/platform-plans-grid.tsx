'use client';

import { CheckCircle2, Crown, Sparkles, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PlatformPlan } from '@/types/subscription.types';

interface PlatformPlansGridProps {
    plans: PlatformPlan[];
    activePlanId?: string;
    hasPendingRequest: boolean;
    onSelectPlan: (plan: PlatformPlan) => void;
}

function formatPriceToman(price: number): string {
    if (!price || price <= 0) return 'رایگان';
    return `${new Intl.NumberFormat('fa-IR').format(price)} تومان`;
}

export function PlatformPlansGrid({
                                      plans,
                                      activePlanId,
                                      hasPendingRequest,
                                      onSelectPlan,
                                  }: PlatformPlansGridProps) {
    if (plans.length === 0) {
        return (
            <div className="rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center text-xs text-muted-foreground">
                در حال حاضر پلن اشتراکی در سیستم تعریف نشده است.
            </div>
        );
    }

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-base font-black text-foreground sm:text-lg">
                    پلن‌های اشتراک مربیان
                </h2>
                {hasPendingRequest && (
                    <span className="rounded-full border border-amber-500/30 bg-amber-500/12 px-3 py-1 text-[11px] font-extrabold text-amber-500">
            شما یک درخواست در انتظار تایید ادمین دارید
          </span>
                )}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {plans.map((plan) => {
                    const isCurrentPlan = activePlanId === plan.id;
                    const isFree = !plan.priceToman || plan.priceToman <= 0;

                    return (
                        <article
                            key={plan.id}
                            className={`relative flex flex-col justify-between rounded-[2rem] border p-6 text-start transition-all ${
                                plan.isPopular
                                    ? 'border-primary/60 bg-gradient-to-b from-primary/10 via-card to-card shadow-lg shadow-primary/10'
                                    : 'border-border/80 bg-card/90 shadow-xs hover:border-primary/40'
                            }`}
                        >
                            {plan.isPopular && (
                                <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-black text-primary-foreground shadow-sm">
                  <Sparkles className="size-3" />
                  <span>پیشنهاد ویژه</span>
                </span>
                            )}

                            <div>
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-lg font-black text-foreground">
                                        {plan.name}
                                    </h3>
                                    {isCurrentPlan && (
                                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-500">
                      پلن فعلی شما
                    </span>
                                    )}
                                </div>

                                {plan.description && (
                                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                        {plan.description}
                                    </p>
                                )}

                                <div className="mt-5 rounded-2xl border border-border/70 bg-background/70 p-4">
                                    <div className="text-xl font-black text-primary">
                                        {formatPriceToman(plan.priceToman)}
                                    </div>
                                    <div className="mt-1 text-[11px] font-semibold text-muted-foreground">
                                        مدت اعتبار: {plan.durationDays} روز
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center gap-2 rounded-xl bg-secondary/10 px-3.5 py-2.5 text-xs font-extrabold text-secondary">
                                    <Users className="size-4" />
                                    <span>ظرفیت همزمان تا {plan.maxClients} شاگرد</span>
                                </div>

                                {plan.features && plan.features.length > 0 && (
                                    <ul className="mt-4 space-y-2.5">
                                        {plan.features.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2 text-xs font-medium text-foreground/90"
                                            >
                                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>

                            <div className="mt-6 pt-4">
                                <Button
                                    type="button"
                                    disabled={hasPendingRequest}
                                    onClick={() => onSelectPlan(plan)}
                                    variant={plan.isPopular ? 'default' : 'outline'}
                                    className="h-11 w-full rounded-2xl text-xs font-black"
                                >
                                    <Crown className="size-4" />
                                    <span>
                    {isCurrentPlan
                        ? 'تمدید همین پلن'
                        : isFree
                            ? 'فعالسازی پلن رایگان'
                            : 'انتخاب و ثبت فیش واریزی'}
                  </span>
                                </Button>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}