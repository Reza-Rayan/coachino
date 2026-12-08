'use client';

import Link from 'next/link';
import {ArrowLeft, CheckCircle2, ShieldCheck, Sparkles,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {COACH_PROFILE_CONTENT} from '@/constants';
import type {PricingPlan, PublicCoachDetail} from '@/types/user.types';

interface CoachBookingSidebarProps {
    coach: PublicCoachDetail;
    selectedPlan: PricingPlan | null;
}

export function CoachBookingSidebar({
                                        coach,
                                        selectedPlan,
                                    }: CoachBookingSidebarProps) {
    const copy = COACH_PROFILE_CONTENT.sidebar;

    const numericPrice = selectedPlan ? Number(selectedPlan.priceToman) : 0;
    const hasValidPrice = !Number.isNaN(numericPrice) && numericPrice > 0;

    const checkoutHref = selectedPlan
        ? `/login?redirect=${encodeURIComponent(
            `/coaches/${coach.slug}?plan=${selectedPlan.id ?? selectedPlan.title}`,
        )}`
        : `/login?redirect=${encodeURIComponent(`/coaches/${coach.slug}?request=direct`)}`;

    return (
        <aside className="lg:sticky lg:top-24">
            <div
                className="relative overflow-hidden rounded-[2rem] border border-primary/30 bg-card/95 p-6 shadow-2xl shadow-black/[0.05] backdrop-blur-xl dark:shadow-black/40">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -end-16 size-48 rounded-full bg-primary/15 blur-3xl"
                />

                <div className="relative z-10">
          <span
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <Sparkles className="size-3.5"/>
              {copy.badge}
          </span>

                    <div className="mt-5 rounded-2xl border border-border/80 bg-background/80 p-4">
                        <p className="text-[11px] font-medium text-muted-foreground">
                            {copy.selectedPlanLabel}
                        </p>
                        <p className="mt-1 text-sm font-black text-foreground">
                            {selectedPlan ? selectedPlan.title : copy.customRequestTitle}
                        </p>

                        {selectedPlan ? (
                            <div className="mt-3 flex items-center justify-between border-t border-border/65 pt-3">
                <span className="text-xs text-muted-foreground">
                  {copy.totalPriceLabel}
                </span>
                                {hasValidPrice ? (
                                    <span className="text-base font-black text-primary">
                    {numericPrice.toLocaleString('fa-IR')}{' '}
                                        <span className="text-[11px] font-normal text-muted-foreground">
                      {copy.currency}
                    </span>
                  </span>
                                ) : (
                                    <span className="text-xs font-bold text-foreground">
                    توافقی
                  </span>
                                )}
                            </div>
                        ) : (
                            <p className="mt-1.5 text-[11px] text-muted-foreground">
                                {copy.customRequestSubtitle}
                            </p>
                        )}
                    </div>

                    <div className="mt-5">
                        <Button
                            size="lg"
                            className="group h-12 w-full rounded-2xl text-xs font-bold shadow-lg shadow-primary/25"
                            render={<Link href={checkoutHref}/>}
                        >
                            {selectedPlan ? copy.startCtaLabel : copy.customStartCtaLabel}
                            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                        </Button>

                        <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
                            {copy.loginHint}
                        </p>
                    </div>

                    <div className="mt-6 space-y-2.5 border-t border-border/65 pt-5">
                        {copy.guarantees.map((item, idx) => (
                            <div
                                key={idx}
                                className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground"
                            >
                                {idx === 1 ? (
                                    <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-secondary"/>
                                ) : (
                                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary"/>
                                )}
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    );
}