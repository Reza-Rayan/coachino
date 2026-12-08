'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { PUBLIC_NAV_LINKS } from '@/constants/menu-items';

interface PublicDesktopNavProps {
    pathname: string;
}

export function PublicDesktopNav({ pathname }: PublicDesktopNavProps) {
    return (
        <nav className="hidden items-center gap-1 rounded-2xl border border-border/60 bg-muted/45 p-1 lg:flex">
            {PUBLIC_NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            'flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200',
                            isActive
                                ? 'bg-card font-bold text-primary shadow-2xs'
                                : 'text-muted-foreground hover:bg-card/60 hover:text-foreground',
                        )}
                    >
                        <Icon className={cn('size-3.5', isActive && 'text-primary')} />
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}