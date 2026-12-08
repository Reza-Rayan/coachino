import { Suspense, type ReactNode } from 'react';
import { PublicNavbar } from '@/components/layout/public/public-navbar';
import { PublicFooter } from '@/components/layout/public/public-footer';

function NavbarFallback() {
    return (
        <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4">
            <div className="mx-auto h-16 max-w-6xl animate-pulse rounded-2xl border border-border/75 bg-card/80 backdrop-blur-xl" />
        </header>
    );
}

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-dvh flex-col">
            <Suspense fallback={<NavbarFallback />}>
                <PublicNavbar />
            </Suspense>
            <main className="flex-1">{children}</main>
            <PublicFooter />
        </div>
    );
}