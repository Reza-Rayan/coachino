import Link from 'next/link';
import {ArrowLeft, BadgeCheck, Calendar, CheckCircle2, Sparkles,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {CoachingPlan} from '@/types/plan.types';

interface PlanCardProps {
    plan: CoachingPlan;
}

function formatToman(amount: number): string {
    if (!amount || amount <= 0) return 'رایگان';
    return new Intl.NumberFormat('fa-IR').format(amount);
}

export function PlanCard({plan}: PlanCardProps) {
    const coachName =
        plan.coach?.user?.fullName?.replace(/\(.*?\)/g, '').trim() ||
        'مربی تایید شده کوچینو';

    const coachProfileHref = plan.coach?.slug
        ? `/coaches/${plan.coach.slug}?planId=${plan.id}`
        : `/coaches?planId=${plan.id}`;

    return (
        <article
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/80 bg-card/85 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl hover:shadow-primary/[0.06]">
            <div>
                <div className="flex items-start justify-between gap-3">
          <span
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
            <Calendar className="size-3.5"/>
              {new Intl.NumberFormat('fa-IR').format(plan.durationDays)} روزه
          </span>

                    {plan.coach?.isVerified && (
                        <span
                            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-500">
              <BadgeCheck className="size-3"/>
              مربی تایید شده
            </span>
                    )}
                </div>

                <h2 className="mt-4 text-lg font-black text-foreground transition-colors group-hover:text-primary">
                    {plan.title}
                </h2>

                {plan.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {plan.description}
                    </p>
                )}

                <div className="mt-5 rounded-2xl border border-border/75 bg-background/70 p-4">
          <span className="text-[11px] font-semibold text-muted-foreground">
            هزینه کل دوره
          </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-foreground">
              {formatToman(plan.price)}
            </span>
                        {plan.price > 0 && (
                            <span className="text-xs font-bold text-muted-foreground">
                تومان
              </span>
                        )}
                    </div>
                </div>

                {plan.features && plan.features.length > 0 && (
                    <ul className="mt-5 space-y-2.5">
                        {plan.features.map((feature, index) => (
                            <li
                                key={`${plan.id}-feat-${index}`}
                                className="flex items-start gap-2 text-xs text-foreground/90"
                            >
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary"/>
                                <span className="leading-relaxed">{feature}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="mt-6 space-y-4 border-t border-border/65 pt-4">
                {plan.coach && (
                    <div className="flex items-center gap-2.5">
                        {plan.coach.user?.avatarUrl ? (
                            <img
                                src={plan.coach.user.avatarUrl}
                                alt={coachName}
                                className="size-9 shrink-0 rounded-xl border border-primary/30 object-cover"
                            />
                        ) : (
                            <div
                                className="coachino-gradient flex size-9 shrink-0 items-center justify-center rounded-xl text-xs font-black text-primary-foreground">
                                {coachName.slice(0, 2)}
                            </div>
                        )}

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-black text-foreground">
                                {coachName}
                            </p>
                            <p className="truncate text-[10px] text-muted-foreground">
                                {plan.coach.specialty || 'مربی بدنسازی و تغذیه'}
                            </p>
                        </div>
                    </div>
                )}

                <Button
                    size="lg"
                    className="group/btn h-11 w-full rounded-2xl text-xs font-bold shadow-md shadow-primary/15"
                    render={<Link href={coachProfileHref}/>}
                >
                    <Sparkles className="size-3.5"/>
                    <span>مشاهده و ثبت سفارش پلن</span>
                    <ArrowLeft className="size-4 transition-transform duration-200 group-hover/btn:-translate-x-1"/>
                </Button>
            </div>
        </article>
    );
}