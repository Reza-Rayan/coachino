'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useTheme} from 'next-themes';
import {Calendar, ExternalLink, Menu} from 'lucide-react';
import {DASHBOARD_LAYOUT_CONTENT, DASHBOARD_NAVIGATION} from '@/constants';
import {useAuthStore} from '@/stores/auth.store';
import {ThemeToggle} from "@/components/shared/theme-toggle";

interface DashboardTopbarProps {
    onOpenMobileMenu: () => void;
}

export function DashboardTopbar({onOpenMobileMenu}: DashboardTopbarProps) {
    const pathname = usePathname();
    const {resolvedTheme, setTheme} = useTheme();
    const user = useAuthStore((s) => s.user);
    const [todayPersian, setTodayPersian] = useState('');

    useEffect(() => {
        setTodayPersian(
            new Intl.DateTimeFormat('fa-IR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
            }).format(new Date()),
        );
    }, []);

    const isCoach = user?.role === 'COACH';
    const navList = isCoach
        ? DASHBOARD_NAVIGATION.COACH
        : DASHBOARD_NAVIGATION.CLIENT;

    const currentNav = navList.find(
        (item) =>
            pathname === item.href ||
            (item.href !== '/dashboard' &&
                item.href !== '/coach/dashboard' &&
                pathname.startsWith(item.href)),
    );

    const cleanName =
        user?.fullName?.replace(/\(.*?\)/g, '').trim() ||
        (isCoach
            ? DASHBOARD_LAYOUT_CONTENT.roles.COACH.defaultName
            : DASHBOARD_LAYOUT_CONTENT.roles.CLIENT.defaultName);

    return (
        <header
            className="sticky top-0 z-30 flex h-[72px] shrink-0 items-center justify-between border-b border-border/60 bg-card/65 px-4 backdrop-blur-xl sm:px-8">
            {/* Right Side (RTL Start): Mobile Trigger + Breadcrumb Title */}
            <div className="flex items-center gap-3.5">
                <button
                    type="button"
                    onClick={onOpenMobileMenu}
                    aria-label={DASHBOARD_LAYOUT_CONTENT.topbar.menuAriaLabel}
                    className="flex size-10 items-center justify-center rounded-xl border border-border/80 bg-background/80 text-foreground transition-colors hover:border-primary/45 lg:hidden"
                >
                    <Menu className="size-4.5"/>
                </button>

                <div className="text-start">
                    <div className="flex items-center gap-2">
                        <h1 className="text-sm font-black text-foreground sm:text-base">
                            {currentNav?.label || 'پیشخوان'}
                        </h1>
                        <span
                            className="hidden rounded-full border border-border/70 bg-background/70 px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground sm:inline-block">
              {cleanName}
            </span>
                    </div>

                    {todayPersian && (
                        <p className="mt-0.5 hidden items-center gap-1 text-[11px] text-muted-foreground sm:flex">
                            <Calendar className="size-3 text-primary"/>
                            <span>{todayPersian}</span>
                        </p>
                    )}
                </div>
            </div>

            {/* Left Side (RTL End): Quick Pills */}
            <div className="flex items-center gap-2">
                {isCoach && user?.coachProfile?.slug && (
                    <Link
                        href={`/coaches/${user.coachProfile.slug}`}
                        target="_blank"
                        className="hidden items-center gap-1.5 rounded-full border border-border/75 bg-background/75 px-3.5 py-2 text-xs font-bold text-foreground transition-all hover:border-primary/45 hover:text-primary sm:inline-flex"
                    >
                        <span>پروفایل عمومی</span>
                        <ExternalLink className="size-3.5"/>
                    </Link>
                )}

                <ThemeToggle showLabel={true}/>
            </div>
        </header>
    );
}