'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { DASHBOARD_LAYOUT_CONTENT } from '@/constants';
import { logoutRequest } from '@/services/auth.service';
import { useAuthStore } from '@/stores/auth.store';
import { DashboardSidebar } from './dashboard-sidebar';
import { DashboardTopbar } from './dashboard-topbar';

const SIDEBAR_COLLAPSE_KEY = 'coachino-sidebar-collapsed';

export function DashboardShell({ children }: { children: ReactNode }) {
    const router = useRouter();
    const logout = useAuthStore((s) => s.logout);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(SIDEBAR_COLLAPSE_KEY);
        if (saved === 'true') {
            setCollapsed(true);
        }
    }, []);

    const handleToggleCollapse = () => {
        setCollapsed((prev) => {
            const next = !prev;
            localStorage.setItem(SIDEBAR_COLLAPSE_KEY, String(next));
            return next;
        });
    };

    const handleLogout = async () => {
        await logoutRequest();
        logout();
        toast.success(DASHBOARD_LAYOUT_CONTENT.topbar.logoutSuccessToast);
        router.replace('/login');
    };

    return (
        <div className="relative isolate flex min-h-dvh bg-[#090c10] text-foreground selection:bg-primary/25 selection:text-primary dark:bg-[#07090c] bg-background">
            {/* Ambient Radial Lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute -top-40 start-1/4 size-[34rem] rounded-full bg-primary/[0.06] blur-[160px]" />
                <div className="absolute top-1/2 -end-32 size-[28rem] rounded-full bg-secondary/[0.05] blur-[150px]" />
            </div>

            {/* Floating Sidebar Wrapper */}
            <DashboardSidebar
                collapsed={collapsed}
                onToggleCollapse={handleToggleCollapse}
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
                onLogout={() => void handleLogout()}
            />

            {/* Main Workspace Column */}
            <div className="flex min-h-dvh min-w-0 flex-1 flex-col lg:py-3 lg:pe-3">
                <div className="flex min-h-full flex-1 flex-col overflow-hidden bg-card/45 backdrop-blur-xl lg:rounded-[1.75rem] lg:border lg:border-border/65 lg:shadow-2xl lg:shadow-black/20">
                    <DashboardTopbar onOpenMobileMenu={() => setMobileOpen(true)} />

                    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}