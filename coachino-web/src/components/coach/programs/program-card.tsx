'use client';

import {CalendarDays, Dumbbell, Eye, Pencil, Send, Trash2, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {Program} from '@/types/program.types';

interface ProgramCardProps {
    program: Program;
    onPreview: (program: Program) => void;
    onEdit: (program: Program) => void;
    onDelete: (program: Program) => void;
    onAssignTemplate?: (program: Program) => void;
}

export function ProgramCard({
                                program,
                                onPreview,
                                onEdit,
                                onDelete,
                                onAssignTemplate,
                            }: ProgramCardProps) {
    const isWorkout = program.type === 'WORKOUT';
    const daysCount = program.days?.length ?? 0;
    const totalItems =
        program.days?.reduce((acc, day) => acc + (day.items?.length ?? 0), 0) ?? 0;

    return (
        <article
            className="flex flex-col justify-between rounded-3xl border border-border/80 bg-card/90 p-5 text-start shadow-xs transition-all hover:border-primary/40 hover:shadow-md">
            <div>
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div
                            className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                                isWorkout
                                    ? 'bg-primary/12 text-primary'
                                    : 'bg-secondary/15 text-secondary'
                            }`}
                        >
                            {isWorkout ? (
                                <Dumbbell className="size-5"/>
                            ) : (
                                <Utensils className="size-5"/>
                            )}
                        </div>

                        <div>
                            <h3 className="line-clamp-1 text-sm font-black text-foreground">
                                {program.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] font-semibold text-muted-foreground">
                                {program.isTemplate
                                    ? 'قالب آماده قابل استفاده مجدد'
                                    : 'برنامه اختصاصی شاگرد'}
                            </p>
                        </div>
                    </div>

                    <span
                        className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-500">
            {program.status === 'ARCHIVED' ? 'آرشیو' : 'فعال'}
          </span>
                </div>

                {program.description && (
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {program.description}
                    </p>
                )}

                <div
                    className="mt-4 flex items-center gap-3 rounded-2xl border border-border/65 bg-background/60 px-3.5 py-2.5 text-xs font-bold text-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-primary"/>
            <span>{daysCount} روز</span>
          </span>
                    <span className="text-border">|</span>
                    <span>
            {totalItems} {isWorkout ? 'حرکت تمرینی' : 'وعده غذایی'}
          </span>
                </div>
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-border/65 pt-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => onPreview(program)}
                    className="h-9 flex-1 rounded-xl text-xs font-bold"
                >
                    <Eye className="size-3.5"/>
                    <span>مشاهده</span>
                </Button>

                {program.isTemplate && onAssignTemplate && (
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={() => onAssignTemplate(program)}
                        className="h-9 rounded-xl px-3 text-xs font-bold"
                    >
                        <Send className="size-3.5"/>
                        <span>ارسال به شاگرد</span>
                    </Button>
                )}

                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => onEdit(program)}
                    className="h-9 rounded-xl px-2.5 text-muted-foreground hover:text-foreground"
                    title="ویرایش برنامه"
                >
                    <Pencil className="size-3.5"/>
                </Button>

                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => onDelete(program)}
                    className="h-9 rounded-xl px-2.5 text-destructive hover:bg-destructive/12 hover:text-destructive"
                    title="حذف برنامه"
                >
                    <Trash2 className="size-3.5"/>
                </Button>
            </div>
        </article>
    );
}