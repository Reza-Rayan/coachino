'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import {Calendar, ClipboardCheck, ExternalLink, FileText, Flame, Sparkles, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import type {Program} from '@/types/program.types';
import {DietMealCard} from './diet-meal-card';
import {LogDietDayModal} from './log-diet-day-modal';

interface DietProgramViewerProps {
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

export function DietProgramViewer({program}: DietProgramViewerProps) {
    const sortedDays = [...(program.days ?? [])].sort(
        (a, b) => a.dayNumber - b.dayNumber,
    );
    const [selectedDayNumber, setSelectedDayNumber] = useState<number>(
        sortedDays[0]?.dayNumber ?? 1,
    );
    const [isLogModalOpen, setIsLogModalOpen] = useState(false);

    useEffect(() => {
        setSelectedDayNumber(sortedDays[0]?.dayNumber ?? 1);
    }, [program.id]);

    const activeDay =
        sortedDays.find((d) => d.dayNumber === selectedDayNumber) ?? sortedDays[0];

    const totalDayCalories = (activeDay?.items ?? []).reduce(
        (sum, item) => sum + (Number(item.calories) || 0),
        0,
    );

    const coachName = program.coach?.fullName?.trim() || 'مربی کوچینو';

    return (
        <div className="space-y-5">
            <section className="rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="space-y-2.5">
                        <div
                            className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-secondary/12 px-3 py-1 text-[11px] font-extrabold text-secondary">
                            <Utensils className="size-3.5"/>
                            <span>برنامه تغذیه اختصاصی ({sortedDays.length} روزه)</span>
                        </div>

                        <h2 className="text-lg font-black text-foreground sm:text-xl">
                            {program.title}
                        </h2>

                        {program.description && (
                            <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                                {program.description}
                            </p>
                        )}
                    </div>

                    {program.coach && (
                        <div
                            className="flex shrink-0 items-center gap-3 rounded-2xl border border-border/75 bg-background/65 px-4 py-3">
                            {program.coach.avatarUrl ? (
                                <img
                                    src={program.coach.avatarUrl}
                                    alt={coachName}
                                    className="size-11 rounded-xl border border-border/80 object-cover"
                                />
                            ) : (
                                <div
                                    className="flex size-11 items-center justify-center rounded-xl bg-secondary/15 text-xs font-black text-secondary">
                                    {coachName.slice(0, 2)}
                                </div>
                            )}

                            <div>
                <span className="text-[10px] font-bold text-muted-foreground">
                  تنظیم‌شده توسط مربی
                </span>
                                <div className="flex items-center gap-1.5">
                                    <p className="text-xs font-black text-foreground">
                                        {coachName}
                                    </p>
                                    {program.coach.slug && (
                                        <Link
                                            href={`/coaches/${program.coach.slug}`}
                                            className="text-primary hover:opacity-80"
                                            title="مشاهده پروفایل مربی"
                                        >
                                            <ExternalLink className="size-3"/>
                                        </Link>
                                    )}
                                </div>
                                <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                                    <Calendar className="size-3 text-secondary"/>
                                    <span>به‌روزرسانی: {formatPersianDate(program.updatedAt)}</span>
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {sortedDays.length > 0 && (
                    <div className="mt-5 flex items-center gap-2 overflow-x-auto border-t border-border/65 pt-4 pb-1">
                        {sortedDays.map((day) => {
                            const isSelected = day.dayNumber === activeDay?.dayNumber;
                            return (
                                <button
                                    key={day.dayNumber}
                                    type="button"
                                    onClick={() => setSelectedDayNumber(day.dayNumber)}
                                    className={`shrink-0 rounded-2xl border px-4 py-2 text-xs font-extrabold transition-all ${
                                        isSelected
                                            ? 'border-secondary bg-secondary text-secondary-foreground shadow-xs'
                                            : 'border-border/75 bg-background/60 text-muted-foreground hover:border-secondary/45 hover:text-foreground'
                                    }`}
                                >
                                    روز {day.dayNumber}
                                </button>
                            );
                        })}
                    </div>
                )}
            </section>

            {activeDay ? (
                <section className="rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/65 pb-4">
                        <div className="flex items-center gap-2.5">
                            <div
                                className="flex size-10 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                                <Sparkles className="size-5"/>
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-foreground sm:text-base">
                                    {activeDay.title || `رژیم روز ${activeDay.dayNumber}`}
                                </h3>
                                <div
                                    className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground">
                                    <span>{activeDay.items.length} وعده غذایی</span>
                                    {totalDayCalories > 0 && (
                                        <span className="inline-flex items-center gap-1 font-extrabold text-amber-500">
                      <Flame className="size-3.5"/>
                      <span>مجموع: {totalDayCalories} کیلوکالری</span>
                    </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <Button
                            type="button"
                            onClick={() => setIsLogModalOpen(true)}
                            className="h-10 rounded-xl px-4 text-xs font-black"
                        >
                            <ClipboardCheck className="size-4"/>
                            <span>ثبت رعایت رژیم این روز</span>
                        </Button>
                    </div>

                    {activeDay.items.length === 0 ? (
                        <div
                            className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-background/50 p-8 text-center">
                            <FileText className="size-7 text-muted-foreground"/>
                            <p className="mt-2 text-xs font-bold text-foreground">
                                وعده‌ای برای این روز ثبت نشده است
                            </p>
                        </div>
                    ) : (
                        <div className="mt-4 space-y-3">
                            {activeDay.items.map((item, idx) => (
                                <DietMealCard
                                    key={`${item.name}-${idx}`}
                                    item={item}
                                    index={idx}
                                />
                            ))}
                        </div>
                    )}

                    <LogDietDayModal
                        open={isLogModalOpen}
                        programId={program.id}
                        programTitle={program.title}
                        dayNumber={activeDay.dayNumber}
                        dayTitle={activeDay.title || `روز ${activeDay.dayNumber}`}
                        onClose={() => setIsLogModalOpen(false)}
                    />
                </section>
            ) : null}
        </div>
    );
}