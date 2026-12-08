'use client';

import {useState} from 'react';
import Link from 'next/link';
import {AlertCircle, Dumbbell, RefreshCw, Utensils,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useMyPrograms} from '@/hooks/programs';
import {DietProgramViewer} from './_components/diet-program-viewer';

export default function ClientDietsPage() {
    const {data, isLoading, isError, refetch} = useMyPrograms();
    const [selectedProgramId, setSelectedProgramId] = useState<string | null>(
        null,
    );

    const dietPrograms = (data ?? []).filter((p) => p.type === 'DIET');
    const activeProgram =
        dietPrograms.find((p) => p.id === selectedProgramId) ?? dietPrograms[0];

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
                    خطا در دریافت برنامه‌های تغذیه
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
                    <div
                        className="flex size-12 items-center justify-center rounded-2xl bg-secondary/15 text-secondary">
                        <Utensils className="size-6"/>
                    </div>
                    <div>
                        <h1 className="text-lg font-black text-foreground sm:text-xl">
                            برنامه‌های تغذیه من
                        </h1>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            مشاهده وعده‌های غذایی روزانه، کالری و درشت‌مغذی‌ها و ثبت پایبندی به رژیم
                        </p>
                    </div>
                </div>

                <Button
                    variant="outline"
                    className="h-10 rounded-xl px-4 text-xs font-bold"
                >
                    <Link href="/dashboard/workouts" className={`flex items-center gap-1`}>
                        <Dumbbell className="size-4 text-primary"/>
                        <span>مشاهده برنامه‌های تمرینی</span>
                    </Link>
                </Button>
            </header>

            {dietPrograms.length === 0 ? (
                <div
                    className="flex min-h-[42vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                    <div
                        className="flex size-14 items-center justify-center rounded-2xl border border-secondary/25 bg-secondary/12 text-secondary">
                        <Utensils className="size-7"/>
                    </div>
                    <h3 className="mt-4 text-base font-black text-foreground">
                        هنوز برنامه تغذیه‌ای برای شما ثبت نشده است
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                        پس از تنظیم برنامه غذایی اختصاصی توسط مربی، وعده‌ها و کالری‌های هر
                        روز در این بخش نمایش داده می‌شوند.
                    </p>
                </div>
            ) : (
                <>
                    {dietPrograms.length > 1 && (
                        <div className="flex flex-wrap items-center gap-2">
                            {dietPrograms.map((prog) => {
                                const isSelected = prog.id === activeProgram?.id;
                                return (
                                    <button
                                        key={prog.id}
                                        type="button"
                                        onClick={() => setSelectedProgramId(prog.id)}
                                        className={`rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition-all ${
                                            isSelected
                                                ? 'border-secondary bg-secondary/15 text-secondary'
                                                : 'border-border/75 bg-card/80 text-muted-foreground hover:border-secondary/45 hover:text-foreground'
                                        }`}
                                    >
                                        {prog.title}
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {activeProgram && <DietProgramViewer program={activeProgram}/>}
                </>
            )}
        </div>
    );
}