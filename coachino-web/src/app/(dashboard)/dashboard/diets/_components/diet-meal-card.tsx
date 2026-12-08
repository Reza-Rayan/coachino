'use client';

import {Flame, Info, PieChart, Utensils} from 'lucide-react';
import type {ProgramItem} from '@/types/program.types';

interface DietMealCardProps {
    item: ProgramItem;
    index: number;
}

const MEAL_LABELS = [
    'وعده اول (صبحانه)',
    'وعده دوم (ناهار)',
    'وعده سوم (شام)',
    'وعده چهارم',
    'وعده پنجم',
    'وعده ششم',
];

export function DietMealCard({item, index}: DietMealCardProps) {
    const mealBadge = MEAL_LABELS[index] ?? `وعده ${index + 1}`;

    return (
        <article
            className="rounded-2xl border border-border/75 bg-background/65 p-4 text-start transition-colors hover:border-secondary/45">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3">
                    <div
                        className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                        <Utensils className="size-4"/>
                    </div>

                    <div className="space-y-1">
            <span
                className="inline-block rounded-lg bg-muted/70 px-2 py-0.5 text-[10px] font-extrabold text-muted-foreground">
              {mealBadge}
            </span>

                        <h4 className="text-sm font-black text-foreground">{item.name}</h4>

                        {item.macros && (
                            <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground/85">
                                <PieChart className="size-3.5 shrink-0 text-primary"/>
                                <span>{item.macros}</span>
                            </p>
                        )}

                        {item.notes && (
                            <p className="flex items-center gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
                                <Info className="size-3.5 shrink-0 text-secondary"/>
                                <span>{item.notes}</span>
                            </p>
                        )}
                    </div>
                </div>

                {item.calories !== undefined && item.calories > 0 && (
                    <span
                        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-black text-amber-500">
            <Flame className="size-3.5"/>
            <span>{item.calories} کیلوکالری</span>
          </span>
                )}
            </div>
        </article>
    );
}