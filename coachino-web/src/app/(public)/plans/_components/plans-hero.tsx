import { Crown } from 'lucide-react';

interface PlansHeroProps {
    totalPlans: number;
}

export function PlansHero({ totalPlans }: PlansHeroProps) {
    return (
        <section className="relative pt-28 pb-8 sm:pt-32 sm:pb-10">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute -top-20 start-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-primary/12 blur-[150px]" />
            </div>

            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
          <Crown className="size-3.5" />
          تعرفه‌ها و اشتراک‌های مربیگری
        </span>

                <h1 className="mt-4 text-2xl font-black tracking-tight text-foreground sm:text-4xl">
                    پلن مناسب برای{' '}
                    <span className="coachino-gradient-text">توسعه کسب‌وکار مربیگری</span>
                </h1>

                <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    از شروع رایگان تا مدیریت نامحدود شاگردان؛ پلن متناسب با تعداد
                    ورزشکاران خود را انتخاب کنید و تمام برنامه‌های تمرینی و تغذیه را یکپارچه
                    مدیریت کنید.
                </p>

                {totalPlans > 0 && (
                    <p className="mt-3 text-[11px] font-bold text-muted-foreground">
                        {new Intl.NumberFormat('fa-IR').format(totalPlans)} پلن اشتراک فعال
                    </p>
                )}
            </div>
        </section>
    );
}