'use client';

import {useState} from 'react';
import Link from 'next/link';
import {AlertCircle, Dumbbell, RefreshCw, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useMyPrograms} from '@/hooks/programs';
import {WorkoutProgramViewer} from './_components/workout-program-viewer';

export default function ClientWorkoutsPage() {
    const {data, isLoading, isError, refetch} = useMyPrograms();
    const [selectedProgramId, setSelectedProgramId] = useState<string | null>(
        null,
    );

    const workoutPrograms = (data ?? []).filter((p) => p.type === 'WORKOUT');
    const activeProgram =
        workoutPrograms.find((p) => p.id === selectedProgramId) ??
        workoutPrograms[0];

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-24 animate-pulse rounded-3xl border border-border/60 bg-card/60"/>
                <div className="h-44 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
                <div className="h-80 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
            </div>
        );
    }

    if (isError) {
        return (
            <div
                className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/75 p-8 text-center">
                <div
                    className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                    <AlertCircle className="size-6"/>
                </div>
                <h2 className="mt-4 text-base font-black text-foreground">
                    خطا در دریافت برنامه‌های تمرینی
                </h2>
                <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                    ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.
                </p>
                <Button
                    onClick={() => void refetch()}
                    className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                >
                    <RefreshCw className="size-3.5"/>
                    <span>تلاش مجدد</span>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <header
                className="flex flex-col justify-between gap-4 rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                        <Dumbbell className="size-6"/>
                    </div>
                    <div>
                        <h1 className="text-lg font-black text-foreground sm:text-xl">
                            برنامه‌های تمرینی من
                        </h1>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            مشاهده جزئیات تمرینات روزانه و ثبت گزارش انجام هر جلسه برای مربی
                        </p>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="h-10 rounded-xl px-4 text-xs font-bold"
                >
                    <Link href="/dashboard/diets" className={"flex items-center gap-1"}>
                        <Utensils className="size-4 text-secondary"/>
                        <span>مشاهده برنامه‌های تغذیه</span>
                    </Link>
                </Button>
            </header>

            {workoutPrograms.length === 0 ? (
                <div
                    className="flex min-h-[42vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                    <div
                        className="flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                        <Dumbbell className="size-7"/>
                    </div>
                    <h3 className="mt-4 text-base font-black text-foreground">
                        هنوز برنامه تمرینی برای شما ثبت نشده است
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                        پس از اینکه مربی برنامه تمرینی اختصاصی را برای شما تنظیم و ارسال
                        کند، تمام روزها و حرکات در این بخش نمایش داده می‌شوند.
                    </p>
                </div>
            ) : (
                <>
                    {workoutPrograms.length > 1 && (
                        <div className="flex flex-wrap items-center gap-2">
                            {workoutPrograms.map((prog) => {
                                const isSelected = prog.id === activeProgram?.id;
                                return (
                                    <button
                                        key={prog.id}
                                        type="button"
                                        onClick={() => setSelectedProgramId(prog.id)}
                                        className={`rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition-all ${
                                            isSelected
                                                ? 'border-primary bg-primary/15 text-primary'
                                                : 'border-border/75 bg-card/80 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                                        }`}
                                    >
                                        {prog.title}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {activeProgram && <WorkoutProgramViewer program={activeProgram}/>}
                </>
            )}
        </div>
    );
}