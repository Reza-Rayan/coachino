'use client';

import {useEffect} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {ArrowUpLeft, Globe, LogOut, PanelRightClose, PanelRightOpen, X,} from 'lucide-react';
import {CLIENT_NAV_LINKS, COACH_NAV_LINKS,} from '@/constants/dashboard-navigation';
import {useAuthStore} from '@/stores/auth.store';
import {cn} from '@/lib/utils';
import {DASHBOARD_LAYOUT_CONTENT} from "@/constants";

interface DashboardSidebarProps {
    collapsed: boolean;
    onToggleCollapse: () => void;
    mobileOpen: boolean;
    onCloseMobile: () => void;
    onLogout: () => void;
}

export function DashboardSidebar({
                                     collapsed,
                                     onToggleCollapse,
                                     mobileOpen,
                                     onCloseMobile,
                                     onLogout,
                                 }: DashboardSidebarProps) {
    const pathname = usePathname();
    const user = useAuthStore((s) => s.user);

    const isCoach = user?.role === 'COACH';
    const navItems = isCoach ? COACH_NAV_LINKS : CLIENT_NAV_LINKS;

    const roleMeta = isCoach
        ? DASHBOARD_LAYOUT_CONTENT.roles.COACH
        : DASHBOARD_LAYOUT_CONTENT.roles.CLIENT;

    const cleanName =
        user?.fullName?.replace(/\(.*?\)/g, '').trim() || roleMeta.defaultName;

    const initials = cleanName.slice(0, 2);

    useEffect(() => {
        if (!mobileOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onCloseMobile();
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [mobileOpen, onCloseMobile]);

    const renderSidebarPanel = (isCompact: boolean) => (
        <div
            className="flex h-full flex-col overflow-hidden bg-card/90 backdrop-blur-2xl lg:rounded-[1.75rem] lg:border lg:border-border/70 lg:shadow-2xl lg:shadow-black/25">
            <div
                className={cn(
                    'flex shrink-0 items-center border-b border-border/60 transition-all',
                    isCompact
                        ? 'flex-col justify-center gap-3 py-4'
                        : 'h-[72px] justify-between px-5',
                )}
            >
                <Link
                    href="/"
                    onClick={onCloseMobile}
                    title="صفحه اصلی کوچینو"
                    className="inline-flex items-center justify-center"
                >
                    {isCompact ? (
                        <>
                            <img
                                src="/logos/coachino-icon-light.svg"
                                alt="کوچینو"
                                className="size-8 object-contain dark:hidden"
                            />
                            <img
                                src="/logos/coachino-icon-dark.svg"
                                alt="کوچینو"
                                className="hidden size-8 object-contain dark:block"
                            />
                        </>
                    ) : (
                        <>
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
                        </>
                    )}
                </Link>

                <button
                    type="button"
                    onClick={onToggleCollapse}
                    title={isCompact ? 'باز کردن منو' : 'جمع کردن منو'}
                    aria-label={isCompact ? 'باز کردن منو' : 'جمع کردن منو'}
                    className="hidden size-8 items-center justify-center rounded-xl border border-border/70 bg-background/60 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary lg:flex"
                >
                    {isCompact ? (
                        <PanelRightOpen className="size-4"/>
                    ) : (
                        <PanelRightClose className="size-4"/>
                    )}
                </button>

                <button
                    type="button"
                    onClick={onCloseMobile}
                    aria-label="بستن منو"
                    className="flex size-8 items-center justify-center rounded-xl border border-border/70 bg-background/70 text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive lg:hidden"
                >
                    <X className="size-4"/>
                </button>
            </div>

            <div
                className={cn(
                    'flex flex-1 flex-col justify-between overflow-y-auto',
                    isCompact ? 'p-2.5' : 'p-4',
                )}
            >
                <div>
                    <div
                        className={cn(
                            'rounded-2xl border border-border/70 bg-gradient-to-b from-background/90 to-background/50 transition-all',
                            isCompact ? 'flex justify-center p-2' : 'p-3.5',
                        )}
                    >
                        <div
                            className={cn(
                                'flex items-center',
                                isCompact ? 'justify-center' : 'gap-3',
                            )}
                            title={isCompact ? `${cleanName} — ${roleMeta.badge}` : undefined}
                        >
                            <div className="relative shrink-0">
                                {user?.avatarUrl ? (
                                    <img
                                        src={user.avatarUrl}
                                        alt={cleanName}
                                        className={cn(
                                            'rounded-xl border border-primary/40 object-cover',
                                            isCompact ? 'size-10' : 'size-11',
                                        )}
                                    />
                                ) : (
                                    <div
                                        className={cn(
                                            'coachino-gradient flex items-center justify-center rounded-xl text-sm font-black text-primary-foreground',
                                            isCompact ? 'size-10' : 'size-11',
                                        )}
                                    >
                                        {initials}
                                    </div>
                                )}
                                <span
                                    aria-hidden="true"
                                    className="absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full border-2 border-card bg-emerald-500"
                                />
                            </div>

                            {!isCompact && (
                                <div className="min-w-0 flex-1 text-start">
                                    <p className="truncate text-sm font-black text-foreground">
                                        {cleanName}
                                    </p>
                                    <span
                                        className={cn(
                                            'mt-1 inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold',
                                            isCoach
                                                ? 'bg-secondary/15 text-secondary'
                                                : 'bg-primary/15 text-primary',
                                        )}
                                    >
                    {roleMeta.badge}
                  </span>
                                </div>
                            )}
                        </div>

                        {!isCompact && isCoach && user?.coachProfile?.slug && (
                            <Link
                                href={`/coaches/${user.coachProfile.slug}`}
                                target="_blank"
                                className="mt-3 flex items-center justify-between rounded-xl border border-primary/25 bg-primary/10 px-3 py-2 text-[11px] font-bold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
                            >
                <span>
                  {DASHBOARD_LAYOUT_CONTENT.topbar.viewPublicProfileLabel}
                </span>
                                <ArrowUpLeft className="size-3.5"/>
                            </Link>
                        )}
                    </div>

                    <div className="mt-6">
                        {!isCompact && (
                            <p className="mb-2 px-3 text-start text-[10px] font-bold tracking-wider text-muted-foreground/65">
                                فضای کاری
                            </p>
                        )}
                        <nav className="space-y-1">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive =
                                    pathname === item.href ||
                                    (item.href !== '/dashboard' &&
                                        item.href !== '/coach/dashboard' &&
                                        pathname.startsWith(item.href));

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onCloseMobile}
                                        title={isCompact ? item.label : undefined}
                                        className={cn(
                                            'group relative flex items-center rounded-xl text-xs font-bold transition-all duration-200',
                                            isCompact
                                                ? 'justify-center p-2.5'
                                                : 'gap-3 px-3 py-2.5 text-start',
                                            isActive
                                                ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                                                : 'text-muted-foreground hover:bg-muted/70 hover:text-foreground',
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                'size-4.5 shrink-0 transition-transform duration-200 group-hover:scale-105',
                                                isActive
                                                    ? 'text-primary-foreground'
                                                    : 'text-muted-foreground group-hover:text-primary',
                                            )}
                                        />

                                        {!isCompact && (
                                            <span className="flex-1 truncate">{item.label}</span>
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                <div className="mt-6 space-y-1 border-t border-border/60 pt-3">
                    <Link
                        href="/"
                        onClick={onCloseMobile}
                        title={
                            isCompact
                                ? DASHBOARD_LAYOUT_CONTENT.topbar.viewSiteLabel
                                : undefined
                        }
                        className={cn(
                            'flex items-center rounded-xl text-xs font-bold text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground',
                            isCompact
                                ? 'justify-center p-2.5'
                                : 'gap-3 px-3 py-2.5 text-start',
                        )}
                    >
                        <Globe className="size-4.5 shrink-0 text-primary"/>
                        {!isCompact && (
                            <span>{DASHBOARD_LAYOUT_CONTENT.topbar.viewSiteLabel}</span>
                        )}
                    </Link>

                    <button
                        type="button"
                        onClick={onLogout}
                        title={
                            isCompact
                                ? DASHBOARD_LAYOUT_CONTENT.topbar.logoutLabel
                                : undefined
                        }
                        className={cn(
                            'flex w-full items-center rounded-xl text-xs font-bold text-destructive/90 transition-colors hover:bg-destructive/12 hover:text-destructive',
                            isCompact
                                ? 'justify-center p-2.5'
                                : 'gap-3 px-3 py-2.5 text-start',
                        )}
                    >
                        <LogOut className="size-4.5 shrink-0"/>
                        {!isCompact && (
                            <span>{DASHBOARD_LAYOUT_CONTENT.topbar.logoutLabel}</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <>
            <aside
                className={cn(
                    'hidden shrink-0 transition-all duration-300 ease-out lg:block lg:p-3',
                    collapsed ? 'w-[92px]' : 'w-[300px]',
                )}
            >
                <div className="sticky top-3 h-[calc(100dvh-1.5rem)]">
                    {renderSidebarPanel(collapsed)}
                </div>
            </aside>

            <div
                aria-hidden={!mobileOpen}
                className={cn(
                    'fixed inset-0 z-50 transition-visibility duration-300 lg:hidden',
                    mobileOpen
                        ? 'pointer-events-auto visible'
                        : 'pointer-events-none invisible',
                )}
            >
                <div
                    onClick={onCloseMobile}
                    className={cn(
                        'fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ease-out',
                        mobileOpen ? 'opacity-100' : 'opacity-0',
                    )}
                />

                <aside
                    className={cn(
                        'fixed inset-y-0 start-0 z-10 h-dvh w-72 border-e border-border/80 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        mobileOpen ? 'translate-x-0' : 'translate-x-full',
                    )}
                >
                    {renderSidebarPanel(false)}
                </aside>
            </div>
        </>
    );
}