'use client';

import Link from 'next/link';
import {ArrowUpLeft, Calendar, Dumbbell, Layers, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {Program} from '@/types/program.types';

interface ClientProgramOverviewCardProps {
    program: Program;
}

function formatPersianDate(isoDate?: string): string {
    if (!isoDate) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return '—';
    }
}

export function ClientProgramOverviewCard({
                                              program,
                                          }: ClientProgramOverviewCardProps) {
    const isWorkout = program.type === 'WORKOUT';
    const targetHref = isWorkout ? '/dashboard/workouts' : '/dashboard/diets';
    const coachName = program.coach?.fullName?.trim() || 'مربی کوچینو';
    const daysCount = program.days?.length ?? 0;

    return (
        <article
            className="flex flex-col justify-between rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs transition-colors hover:border-primary/40">
            <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
          <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold ${
                  isWorkout
                      ? 'border-primary/25 bg-primary/10 text-primary'
                      : 'border-secondary/25 bg-secondary/12 text-secondary'
              }`}
          >
            {isWorkout ? (
                <Dumbbell className="size-3.5"/>
            ) : (
                <Utensils className="size-3.5"/>
            )}
              <span>{isWorkout ? 'برنامه تمرینی' : 'برنامه تغذیه'}</span>
          </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-muted-foreground">
            <Layers className="size-3.5 text-primary"/>
            <span>{daysCount} روزه</span>
          </span>
                </div>

                <h2 className="text-base font-black text-foreground">{program.title}</h2>

                {program.description && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {program.description}
                    </p>
                )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/65 pt-4">
                <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-foreground">
                        مربی: {coachName}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Calendar className="size-3 text-primary"/>
                        <span>به‌روزرسانی: {formatPersianDate(program.updatedAt)}</span>
                    </p>
                </div>

                <Button
                    variant={isWorkout ? 'default' : 'secondary'}
                    className="h-9 shrink-0 rounded-xl px-4 text-xs font-black"
                >
                    <Link href={targetHref} className={`flex items-center gap-1`}>
                        <span>مشاهده برنامه</span>
                        <ArrowUpLeft className="size-3.5"/>
                    </Link>
                </Button>
            </div>
        </article>
    );
}