'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
    ArrowUpLeft,
    LayoutDashboard,
    LogIn,
    Sparkles,
    UserCheck,
    X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { PUBLIC_NAV_LINKS } from '@/constants/menu-items';
import type { UserRole } from '@/stores/auth.store';
import { cn } from '@/lib/utils';

interface PublicMobileMenuProps {
    open: boolean;
    onClose: () => void;
    pathname: string;
    isAuthenticated: boolean;
    dashboardHref: string;
    userName?: string | null;
    userRole?: UserRole;
}

const ROLE_LABELS: Record<UserRole, string> = {
    ADMIN: 'مدیر سیستم',
    COACH: 'مربی',
    CLIENT: 'ورزشکار',
};

export function PublicMobileMenu({
                                     open,
                                     onClose,
                                     pathname,
                                     isAuthenticated,
                                     dashboardHref,
                                     userName,
                                     userRole,
                                 }: PublicMobileMenuProps) {
    useEffect(() => {
        if (!open) return;

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/55 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            />

            <div className="fixed inset-x-0 bottom-0 z-10 mx-auto flex max-h-[90dvh] max-w-lg flex-col overflow-hidden rounded-t-[2rem] border-t border-border/80 bg-card/95 shadow-2xl shadow-black/30 backdrop-blur-2xl animate-in slide-in-from-bottom-8 duration-300">
                <div className="pointer-events-none absolute -top-24 start-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

                <div className="relative px-5 pt-3 pb-4">
                    <div className="mx-auto mb-3.5 h-1.5 w-11 rounded-full bg-muted-foreground/25" />

                    <div className="flex items-center justify-between">
                        <Link href="/" onClick={onClose} className="flex items-center">
                            <img
                                src="/logos/coachino-logo-light.svg"
                                alt="کوچینو"
                                className="h-8 w-auto object-contain dark:hidden"
                            />
                            <img
                                src="/logos/coachino-logo-dark.svg"
                                alt="کوچینو"
                                className="hidden h-8 w-auto object-contain dark:block"
                            />
                        </Link>

                        <div className="flex items-center gap-2">
                            <ThemeToggle />
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="بستن منو"
                                className="flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-background/70 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                            >
                                <X className="size-4.5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="relative flex-1 space-y-5 overflow-y-auto px-5 pb-7">
                    {isAuthenticated ? (
                        <div className="rounded-2xl border border-primary/25 bg-gradient-to-l from-primary/12 via-primary/6 to-transparent p-4">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="coachino-gradient flex size-11 shrink-0 items-center justify-center rounded-2xl text-primary-foreground shadow-md shadow-primary/20">
                                        <UserCheck className="size-5" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-foreground">
                        {userName || 'کاربر کوچینو'}
                      </span>
                                            {userRole && (
                                                <Badge variant="default" className="px-2 py-0.5 text-[11px]">
                                                    {ROLE_LABELS[userRole]}
                                                </Badge>
                                            )}
                                        </div>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            خوش آمدید، آماده ادامه تمرین هستید؟
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <Button
                                className="mt-3.5 w-full shadow-md shadow-primary/20"
                                size="lg"
                                onClick={onClose}
                                render={<Link href={dashboardHref} />}
                            >
                                <LayoutDashboard className="size-4" />
                                ورود به پنل کاربری
                            </Button>
                        </div>
                    ) : (
                        <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/15 via-primary/8 to-card p-4">
                            <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1">
                                    <div className="inline-flex items-center gap-1.5 rounded-lg bg-primary/15 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                                        <Sparkles className="size-3" />
                                        مخصوص مربیان حرفه‌ای
                                    </div>
                                    <h3 className="text-sm font-bold text-foreground">
                                        مربی ورزشی هستید؟
                                    </h3>
                                    <p className="text-xs leading-relaxed text-muted-foreground">
                                        شاگردان خود را مدیریت کنید و با هوش مصنوعی برنامه بنویسید.
                                    </p>
                                </div>

                                <Link
                                    href="/login?role=coach"
                                    onClick={onClose}
                                    className="coachino-gradient flex size-10 shrink-0 items-center justify-center rounded-xl text-primary-foreground shadow-md shadow-primary/25 transition-transform active:scale-95"
                                    aria-label="عضویت به عنوان مربی"
                                >
                                    <ArrowUpLeft className="size-5" />
                                </Link>
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <p className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
                            دسترسی سریع
                        </p>
                        <nav className="grid grid-cols-1 gap-2">
                            {PUBLIC_NAV_LINKS.map((item, index) => {
                                const isActive = pathname === item.href;
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onClose}
                                        style={{ animationDelay: `${index * 45}ms` }}
                                        className={cn(
                                            'group flex items-center justify-between rounded-2xl border p-3 transition-all duration-200 animate-in fade-in slide-in-from-bottom-2 fill-mode-both',
                                            isActive
                                                ? 'border-primary/30 bg-primary/10 shadow-2xs'
                                                : 'border-border/60 bg-background/55 hover:border-primary/25 hover:bg-accent/60',
                                        )}
                                    >
                                        <div className="flex items-center gap-3.5">
                                            <div
                                                className={cn(
                                                    'flex size-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200',
                                                    isActive
                                                        ? 'coachino-gradient text-primary-foreground shadow-sm shadow-primary/25'
                                                        : 'bg-muted/80 text-muted-foreground group-hover:bg-primary/15 group-hover:text-primary',
                                                )}
                                            >
                                                <Icon className="size-4.5" />
                                            </div>

                                            <div className="flex flex-col">
                        <span
                            className={cn(
                                'text-sm font-bold',
                                isActive ? 'text-primary' : 'text-foreground',
                            )}
                        >
                          {item.label}
                        </span>
                                                <span className="text-xs text-muted-foreground">
                          {item.description}
                        </span>
                                            </div>
                                        </div>

                                        <div
                                            className={cn(
                                                'flex size-8 items-center justify-center rounded-lg transition-transform duration-200 group-hover:-translate-x-0.5',
                                                isActive
                                                    ? 'bg-primary/15 text-primary'
                                                    : 'text-muted-foreground/60 group-hover:text-foreground',
                                            )}
                                        >
                                            <ArrowUpLeft className="size-4" />
                                        </div>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {!isAuthenticated && (
                        <div className="pt-1">
                            <Button
                                className="w-full shadow-lg shadow-primary/20"
                                size="lg"
                                onClick={onClose}
                                render={<Link href="/login" />}
                            >
                                <LogIn className="size-4" />
                                ورود یا ثبت‌نام ورزشکاران
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}