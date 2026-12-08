'use client';

import Link from 'next/link';
import {ClipboardCheck, Dumbbell, UserCheck, Utensils,} from 'lucide-react';

export function ClientQuickActionsCard() {
    const actions = [
        {
            title: 'برنامه‌های تمرینی',
            description: 'مشاهده حرکات، ست‌ها و تکرارهای تجویز‌شده توسط مربی',
            href: '/dashboard/programs?type=WORKOUT',
            icon: Dumbbell,
            iconClass: 'bg-primary/12 text-primary',
        },
        {
            title: 'برنامه‌های تغذیه',
            description: 'مشاهده وعده‌های غذایی، کالری و درشت‌مغذی‌های روزانه',
            href: '/dashboard/programs?type=DIET',
            icon: Utensils,
            iconClass: 'bg-secondary/15 text-secondary',
        },
        {
            title: 'ثبت گزارش پیشرفت',
            description: 'ثبت وضعیت انجام برنامه امروز، وزن جدید و عکس پیشرفت',
            href: '/dashboard/progress',
            icon: ClipboardCheck,
            iconClass: 'bg-emerald-500/12 text-emerald-500',
        },
        {
            title: 'مربیان و پرونده ارزیابی',
            description: 'تکمیل مشخصات بدنی و مشاهده دوره‌های فعال با مربیان',
            href: '/dashboard/coaches',
            icon: UserCheck,
            iconClass: 'bg-amber-500/12 text-amber-500',
        },
    ];

    return (
        <section className="rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs">
            <h2 className="text-sm font-black text-foreground sm:text-base">
                دسترسی سریع
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                        <Link
                            key={action.title}
                            href={action.href}
                            className="group rounded-2xl border border-border/75 bg-background/60 p-4 transition-all hover:border-primary/45 hover:bg-background"
                        >
                            <div
                                className={`flex size-10 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${action.iconClass}`}
                            >
                                <Icon className="size-5"/>
                            </div>
                            <h3 className="mt-3 text-xs font-black text-foreground sm:text-sm">
                                {action.title}
                            </h3>
                            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                                {action.description}
                            </p>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}