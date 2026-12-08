import Link from 'next/link';
import {ArrowLeft, CreditCard, Dumbbell, UserCog, Utensils,} from 'lucide-react';

const QUICK_ACTIONS = [
    {
        title: 'طراحی برنامه تمرینی',
        subtitle: 'ایجاد یا تخصیص برنامه به شاگرد',
        href: '/coach/workouts',
        icon: Dumbbell,
        accent: 'primary' as const,
    },
    {
        title: 'تنظیم برنامه تغذیه',
        subtitle: 'محاسبه کالری و وعده‌های غذایی',
        href: '/coach/diets',
        icon: Utensils,
        accent: 'secondary' as const,
    },
    {
        title: 'پروفایل و پلن‌های من',
        subtitle: 'ویرایش تعرفه‌ها، بیو و شماره کارت',
        href: '/coach/profile',
        icon: UserCog,
        accent: 'primary' as const,
    },
    {
        title: 'سفارش‌ها و واریزی‌ها',
        subtitle: 'بررسی فیش‌های پرداخت شاگردان',
        href: '/coach/orders',
        icon: CreditCard,
        accent: 'secondary' as const,
    },
];

export function CoachQuickActionsCard() {
    return (
        <div className="rounded-3xl border border-border/75 bg-card/80 p-6">
            <h3 className="text-base font-black text-foreground">دسترسی‌های سریع</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
                میان‌بر به ابزارهای پرکاربرد مربیگری
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {QUICK_ACTIONS.map((action) => {
                    const Icon = action.icon;
                    const isPrimary = action.accent === 'primary';

                    return (
                        <Link
                            key={action.href}
                            href={action.href}
                            className="group flex items-center justify-between rounded-2xl border border-border/70 bg-background/65 p-4 transition-all hover:border-primary/45 hover:bg-background"
                        >
                            <div className="flex items-center gap-3">
                <span
                    className={
                        isPrimary
                            ? 'flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/14 text-primary'
                            : 'flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary/14 text-secondary'
                    }
                >
                  <Icon className="size-4.5"/>
                </span>
                                <div>
                                    <p className="text-xs font-black text-foreground">
                                        {action.title}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                                        {action.subtitle}
                                    </p>
                                </div>
                            </div>

                            <ArrowLeft
                                className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-primary"/>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}