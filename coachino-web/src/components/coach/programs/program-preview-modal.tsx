'use client';

import {Clock, Dumbbell, ExternalLink, Flame, Layers, Repeat, Utensils, X,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {Program} from '@/types/program.types';

interface ProgramPreviewModalProps {
    program: Program | null;
    onClose: () => void;
}

export function ProgramPreviewModal({
                                        program,
                                        onClose,
                                    }: ProgramPreviewModalProps) {
    if (!program) return null;

    const isWorkout = program.type === 'WORKOUT';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <div
                className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2rem] border border-border/80 bg-card text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                    <div>
            <span
                className="inline-flex items-center gap-1.5 rounded-full bg-primary/12 px-2.5 py-0.5 text-[11px] font-extrabold text-primary">
              {program.isTemplate ? 'قالب آماده' : 'برنامه اختصاصی شاگرد'}
            </span>
                        <h3 className="mt-1 text-base font-black text-foreground sm:text-lg">
                            {program.title}
                        </h3>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="rounded-xl p-2 text-muted-foreground hover:bg-muted"
                    >
                        <X className="size-4"/>
                    </button>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto p-6">
                    {program.description && (
                        <div
                            className="rounded-2xl border border-border/75 bg-background/65 p-4 text-xs leading-relaxed text-muted-foreground">
                            {program.description}
                        </div>
                    )}

                    {program.days?.map((day, idx) => (
                        <div
                            key={day.id ?? idx}
                            className="rounded-3xl border border-border/80 bg-background/55 p-4 sm:p-5"
                        >
                            <div className="flex items-center gap-2.5 border-b border-border/65 pb-3">
                <span
                    className="flex size-7 items-center justify-center rounded-xl bg-primary/15 text-xs font-black text-primary">
                  {day.dayNumber || idx + 1}
                </span>
                                <h4 className="text-sm font-black text-foreground">
                                    {day.title}
                                </h4>
                            </div>

                            <div className="mt-3.5 space-y-2.5">
                                {day.items?.map((item, itemIdx) => (
                                    <div
                                        key={item.id ?? itemIdx}
                                        className="rounded-2xl border border-border/70 bg-card p-3.5"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex items-center gap-2 text-xs font-black text-foreground">
                                                {isWorkout ? (
                                                    <Dumbbell className="size-4 text-primary"/>
                                                ) : (
                                                    <Utensils className="size-4 text-secondary"/>
                                                )}
                                                <span>{item.name}</span>
                                            </div>

                                            {item.videoUrl && (
                                                <a
                                                    href={item.videoUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary hover:bg-primary/20"
                                                >
                                                    <span>مشاهده ویدیو</span>
                                                    <ExternalLink className="size-3"/>
                                                </a>
                                            )}
                                        </div>

                                        <div
                                            className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                                            {isWorkout ? (
                                                <>
                                                    {item.sets && (
                                                        <span
                                                            className="inline-flex items-center gap-1 rounded-lg bg-muted px-2.5 py-1">
                              <Layers className="size-3 text-primary"/>
                              <span>{item.sets} ست</span>
                            </span>
                                                    )}
                                                    {item.reps && (
                                                        <span
                                                            className="inline-flex items-center gap-1 rounded-lg bg-muted px-2.5 py-1">
                              <Repeat className="size-3 text-secondary"/>
                              <span>{item.reps} تکرار</span>
                            </span>
                                                    )}
                                                    {item.restSeconds !== undefined && (
                                                        <span
                                                            className="inline-flex items-center gap-1 rounded-lg bg-muted px-2.5 py-1">
                              <Clock className="size-3 text-amber-500"/>
                              <span>{item.restSeconds} ثانیه استراحت</span>
                            </span>
                                                    )}
                                                </>
                                            ) : (
                                                <>
                                                    {item.calories !== undefined && (
                                                        <span
                                                            className="inline-flex items-center gap-1 rounded-lg bg-muted px-2.5 py-1">
                              <Flame className="size-3 text-amber-500"/>
                              <span>{item.calories} کالری</span>
                            </span>
                                                    )}
                                                    {item.macros && (
                                                        <span className="rounded-lg bg-muted px-2.5 py-1">
                              {item.macros}
                            </span>
                                                    )}
                                                </>
                                            )}
                                        </div>

                                        {item.notes && (
                                            <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                                                {item.notes}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end border-t border-border/70 px-6 py-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="h-10 rounded-xl px-5 text-xs font-bold"
                    >
                        بستن
                    </Button>
                </div>
            </div>
        </div>
    );
}