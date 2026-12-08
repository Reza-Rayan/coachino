'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
    showLabel?: boolean;
    className?: string;
}

export function ThemeToggle({ showLabel = false, className }: ThemeToggleProps) {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Button
                type="button"
                variant="outline"
                size={showLabel ? 'default' : 'icon'}
                disabled
                aria-label="تغییر تم"
                className={cn('rounded-xl', className)}
            >
                <Sun className="size-4 opacity-40" />
                {showLabel && <span className="text-muted-foreground">تغییر تم</span>}
            </Button>
        );
    }

    const isDark = resolvedTheme === 'dark';

    return (
        <Button
            type="button"
            variant="outline"
            size={showLabel ? 'default' : 'icon'}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
            className={cn(
                'relative overflow-hidden rounded-xl border-border/80 bg-card/90 shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-accent/60',
                className,
            )}
        >
      <span className="relative flex size-4 items-center justify-center">
        <Sun
            className={cn(
                'size-4 text-amber-500 transition-all duration-300',
                isDark
                    ? 'rotate-0 scale-100 opacity-100'
                    : 'rotate-90 scale-0 opacity-0',
            )}
        />
        <Moon
            className={cn(
                'absolute size-4 text-slate-700 transition-all duration-300 dark:text-slate-200',
                isDark
                    ? '-rotate-90 scale-0 opacity-0'
                    : 'rotate-0 scale-100 opacity-100',
            )}
        />
      </span>

            {showLabel && (
                <span className="text-xs font-medium">
          {isDark ? 'حالت روشن' : 'حالت تاریک'}
        </span>
            )}
        </Button>
    );
}