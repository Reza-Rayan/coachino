'use client';

import {useEffect} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {Dumbbell, Save, Utensils, X} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {Button} from '@/components/ui/button';
import {type CoachPricingPlanFormValues, coachPricingPlanSchema,} from '@/schemas/coach-profile.schema';
import type {PricingPlan} from '@/types/user.types';

interface CoachPricingPlanModalProps {
    open: boolean;
    editingPlan: PricingPlan | null;
    onClose: () => void;
    onSave: (plan: PricingPlan) => void;
}

function buildPlanId(durationDays: number): string {
    const randomSuffix = Math.random().toString(36).slice(2, 7);
    return `plan-${durationDays}-days-${randomSuffix}`;
}

export function CoachPricingPlanModal({
                                          open,
                                          editingPlan,
                                          onClose,
                                          onSave,
                                      }: CoachPricingPlanModalProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<CoachPricingPlanFormValues>({
        resolver: zodResolver(coachPricingPlanSchema),
        defaultValues: {
            title: '',
            durationDays: 30,
            priceToman: 950000,
            includesWorkout: true,
            includesDiet: true,
        },
    });

    useEffect(() => {
        if (!open) return;

        if (editingPlan) {
            reset({
                id: editingPlan.id,
                title: editingPlan.title,
                durationDays: Number(editingPlan.durationDays) || 30,
                priceToman: Number(editingPlan.priceToman) || 0,
                includesWorkout: editingPlan.includesWorkout ?? true,
                includesDiet: editingPlan.includesDiet ?? true,
            });
        } else {
            reset({
                title: '',
                durationDays: 30,
                priceToman: 950000,
                includesWorkout: true,
                includesDiet: true,
            });
        }
    }, [editingPlan, open, reset]);

    if (!open) return null;

    const onSubmit = (values: CoachPricingPlanFormValues) => {
        onSave({
            id: values.id || buildPlanId(values.durationDays),
            title: values.title.trim(),
            durationDays: values.durationDays,
            priceToman: values.priceToman,
            includesDiet: values.includesDiet,
            includesWorkout: values.includesWorkout,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <div
                className="relative z-10 w-full max-w-lg rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/65 pb-4">
                    <h3 className="text-base font-black text-foreground">
                        {editingPlan ? 'ویرایش تعرفه مربیگری' : 'افزودن تعرفه مربیگری جدید'}
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="rounded-xl p-1.5 text-muted-foreground hover:bg-muted"
                    >
                        <X className="size-4"/>
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            عنوان دوره *
                        </label>
                        <input
                            type="text"
                            {...register('title')}
                            placeholder="مثلاً: دوره یک ماهه (برنامه غذایی + تمرینی)"
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.title && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                مدت دوره (روز) *
                            </label>
                            <input
                                type="number"
                                {...register('durationDays', {valueAsNumber: true})}
                                className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                            />
                            {errors.durationDays && (
                                <p className="text-[11px] font-medium text-destructive">
                                    {errors.durationDays.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                مبلغ دوره (تومان) *
                            </label>
                            <input
                                type="number"
                                step={10000}
                                {...register('priceToman', {valueAsNumber: true})}
                                placeholder="950000"
                                className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                            />
                            {errors.priceToman && (
                                <p className="text-[11px] font-medium text-destructive">
                                    {errors.priceToman.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-foreground">
                            خدمات شامل‌شده در این دوره
                        </label>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            <label
                                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border/80 bg-background/70 p-3 text-xs font-bold text-foreground transition-colors hover:border-primary/45">
                                <input
                                    type="checkbox"
                                    {...register('includesWorkout')}
                                    className="size-4 rounded border-border accent-primary"
                                />
                                <Dumbbell className="size-4 text-primary"/>
                                <span>برنامه تمرینی</span>
                            </label>

                            <label
                                className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border/80 bg-background/70 p-3 text-xs font-bold text-foreground transition-colors hover:border-secondary/45">
                                <input
                                    type="checkbox"
                                    {...register('includesDiet')}
                                    className="size-4 rounded border-border accent-secondary"
                                />
                                <Utensils className="size-4 text-secondary"/>
                                <span>برنامه غذایی</span>
                            </label>
                        </div>

                        {errors.includesWorkout && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.includesWorkout.message}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-end gap-2.5 border-t border-border/65 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="h-10 rounded-xl px-4 text-xs font-bold"
                        >
                            انصراف
                        </Button>
                        <Button
                            type="submit"
                            className="h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            <Save className="size-3.5"/>
                            <span>تایید و ذخیره</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}