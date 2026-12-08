'use client';

import {Clock, Dumbbell, ExternalLink, Info, Layers, Repeat,} from 'lucide-react';
import type {ProgramItem} from '@/types/program.types';

interface WorkoutExerciseCardProps {
    item: ProgramItem;
    index: number;
}

export function WorkoutExerciseCard({
                                        item,
                                        index,
                                    }: WorkoutExerciseCardProps) {
    return (
        <article
            className="rounded-2xl border border-border/75 bg-background/65 p-4 text-start transition-colors hover:border-primary/40">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div
                        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-xs font-black text-primary">
                        {index + 1}
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-foreground">{item.name}</h4>
                        {item.notes && (
                            <p className="mt-1 flex items-center gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
                                <Info className="size-3.5 shrink-0 text-primary"/>
                                <span>{item.notes}</span>
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                    {item.sets && (
                        <span
                            className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-card px-2.5 py-1 font-extrabold text-foreground">
              <Layers className="size-3.5 text-primary"/>
              <span>{item.sets} ست</span>
            </span>
                    )}

                    {item.reps && (
                        <span
                            className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-card px-2.5 py-1 font-extrabold text-foreground">
              <Repeat className="size-3.5 text-secondary"/>
              <span>{item.reps} تکرار</span>
            </span>
                    )}

                    {item.restSeconds !== undefined && item.restSeconds > 0 && (
                        <span
                            className="inline-flex items-center gap-1 rounded-xl border border-border/80 bg-card px-2.5 py-1 font-bold text-muted-foreground">
              <Clock className="size-3.5 text-amber-500"/>
              <span>{item.restSeconds} ثانیه استراحت</span>
            </span>
                    )}

                    {item.videoUrl && (
                        <a
                            href={item.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl bg-primary/12 px-2.5 py-1 font-bold text-primary hover:bg-primary/20"
                        >
                            <Dumbbell className="size-3.5"/>
                            <span>ویدیو آموزشی</span>
                            <ExternalLink className="size-3"/>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}