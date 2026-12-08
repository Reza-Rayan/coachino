'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {LayoutDashboard, LogIn, Menu, Sparkles, UserCheck, X} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Badge} from '@/components/ui/badge';
import {ThemeToggle} from '@/components/shared/theme-toggle';
import {useAuthStore} from '@/stores/auth.store';
import {cn} from '@/lib/utils';
import {PublicDesktopNav} from './public-desktop-nav';
import {PublicMobileMenu} from './public-mobile-menu';
import {UserRole} from "@/types/user.types";

const ROLE_DASHBOARD_MAP: Record<UserRole, string> = {
    ADMIN: '/admin',
    COACH: '/coach',
    CLIENT: '/',
};

const ROLE_LABELS: Record<UserRole, string> = {
    ADMIN: 'مدیر',
    COACH: 'مربی',
    CLIENT: 'ورزشکار',
};

export function PublicNavbar() {
    const pathname = usePathname();
    const {user, accessToken} = useAuthStore();
    const [mounted, setMounted] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        setMounted(true);

        const handleScroll = () => {
            setScrolled(window.scrollY > 16);
        };

        window.addEventListener('scroll', handleScroll, {passive: true});
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    const isAuthenticated = mounted && Boolean(accessToken && user);
    const dashboardHref = user ? ROLE_DASHBOARD_MAP[user.role] + "/dashboard" : '/client';

    return (
        <>
            <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4">
                <div
                    className={cn(
                        'mx-auto flex h-17 max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 transition-all duration-300 sm:px-5',
                        scrolled
                            ? 'border-border/85 bg-card/90 shadow-xl shadow-black/[0.06] backdrop-blur-xl dark:shadow-black/35'
                            : 'border-border/65 bg-card/75 shadow-sm shadow-black/[0.02] backdrop-blur-md',
                    )}
                >
                    <Link
                        href="/"
                        className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02]"
                        aria-label="صفحه اصلی کوچینو"
                    >
                        <img
                            src="/logos/coachino-logo-light.svg"
                            alt="کوچینو"
                            className="h-8 w-auto object-contain dark:hidden sm:h-9"
                        />
                        <img
                            src="/logos/coachino-logo-dark.svg"
                            alt="کوچینو"
                            className="hidden h-8 w-auto object-contain dark:block sm:h-9"
                        />
                    </Link>

                    <PublicDesktopNav pathname={pathname}/>

                    <div className="flex items-center gap-2.5">
                        <div className="hidden sm:block">
                            <ThemeToggle/>
                        </div>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-2">
                                <div
                                    className="hidden items-center gap-2 rounded-xl border border-border/70 bg-muted/50 px-2.5 py-1.5 xl:flex">
                                    <div
                                        className="flex size-6 items-center justify-center rounded-lg bg-primary/15 text-primary">
                                        <UserCheck className="size-3.5"/>
                                    </div>
                                    <span className="max-w-28 truncate text-xs font-semibold text-foreground">
                    {user?.fullName || user?.phone}
                  </span>
                                    {user?.role && (
                                        <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                                            {ROLE_LABELS[user.role]}
                                        </Badge>
                                    )}
                                </div>

                                <Button
                                    size="sm"
                                    className="shadow-sm shadow-primary/20"
                                    render={<Link href={dashboardHref}/>}
                                >
                                    <LayoutDashboard className="size-4"/>
                                    پنل کاربری
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="hidden border-secondary/25 bg-secondary/5 text-secondary hover:bg-secondary/10 hover:text-secondary sm:inline-flex"
                                    render={<Link href="/login?role=coach"/>}
                                >
                                    <Sparkles className="size-3.5"/>
                                    پنل مربیان
                                </Button>

                                <Button
                                    size="sm"
                                    className="hidden shadow-sm shadow-primary/20 sm:inline-flex"
                                    render={<Link href="/login"/>}
                                >
                                    <LogIn className="size-4"/>
                                    ورود / ثبت‌نام
                                </Button>
                            </div>
                        )}

                        <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setMobileMenuOpen((prev) => !prev)}
                            aria-expanded={mobileMenuOpen}
                            aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
                        >
                            {mobileMenuOpen ? <X className="size-5"/> : <Menu className="size-5"/>}
                        </Button>
                    </div>
                </div>
            </header>

            <PublicMobileMenu
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
                pathname={pathname}
                isAuthenticated={isAuthenticated}
                dashboardHref={dashboardHref}
                userName={user?.fullName || user?.phone}
                userRole={user?.role}
            />
        </>
    );
}