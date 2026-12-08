'use client';

import {Dumbbell, Flame, Plus, Trash2, Utensils, Video,} from 'lucide-react';
import {type Control, type FieldErrors, useFieldArray, type UseFormRegister,} from 'react-hook-form';
import {Button} from '@/components/ui/button';
import type {ProgramFormValues} from '@/schemas/program.schema';

interface ProgramDayEditorProps {
    dayIndex: number;
    programType: 'WORKOUT' | 'DIET';
    control: Control<ProgramFormValues>;
    register: UseFormRegister<ProgramFormValues>;
    errors: FieldErrors<ProgramFormValues>;
    canRemoveDay: boolean;
    onRemoveDay: () => void;
}

export function ProgramDayEditor({
                                     dayIndex,
                                     programType,
                                     control,
                                     register,
                                     errors,
                                     canRemoveDay,
                                     onRemoveDay,
                                 }: ProgramDayEditorProps) {
    const {fields, append, remove} = useFieldArray({
        control,
        name: `days.${dayIndex}.items`,
    });

    const isWorkout = programType === 'WORKOUT';
    const dayErrors = errors.days?.[dayIndex];

    const handleAddItem = () => {
        append({
            name: '',
            sets: isWorkout ? '4' : '',
            reps: isWorkout ? '10-12' : '',
            restSeconds: isWorkout ? 90 : undefined,
            calories: !isWorkout ? 450 : undefined,
            macros: '',
            notes: '',
            videoUrl: '',
        });
    };

    return (
        <div className="rounded-3xl border border-border/80 bg-background/60 p-4 sm:p-5">
            <div
                className="flex flex-col gap-3 border-b border-border/65 pb-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 items-center gap-3">
          <span
              className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-xs font-black text-primary">
            {dayIndex + 1}
          </span>

                    <div className="w-full">
                        <input
                            type="text"
                            {...register(`days.${dayIndex}.title`)}
                            placeholder={
                                isWorkout
                                    ? `عنوان روز ${dayIndex + 1} (مثلاً: سینه و جلو بازو)`
                                    : `عنوان روز ${dayIndex + 1} (مثلاً: روز تمرین پرفشار)`
                            }
                            className="h-10 w-full rounded-xl border border-border/80 bg-card px-3.5 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                        />
                        {dayErrors?.title && (
                            <p className="mt-1 text-[11px] text-destructive">
                                {dayErrors.title.message}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleAddItem}
                        className="h-9 rounded-xl px-3 text-xs font-bold"
                    >
                        <Plus className="size-3.5"/>
                        <span>{isWorkout ? 'افزودن حرکت' : 'افزودن وعده'}</span>
                    </Button>

                    {canRemoveDay && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={onRemoveDay}
                            className="h-9 rounded-xl px-2.5 text-destructive hover:bg-destructive/12 hover:text-destructive"
                            title="حذف این روز"
                        >
                            <Trash2 className="size-4"/>
                        </Button>
                    )}
                </div>
            </div>

            <div className="mt-4 space-y-3">
                {fields.map((itemField, itemIndex) => {
                    const itemError = dayErrors?.items?.[itemIndex];

                    return (
                        <div
                            key={itemField.id}
                            className="rounded-2xl border border-border/75 bg-card/90 p-3.5"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex flex-1 items-center gap-2">
                                    {isWorkout ? (
                                        <Dumbbell className="size-4 shrink-0 text-primary"/>
                                    ) : (
                                        <Utensils className="size-4 shrink-0 text-secondary"/>
                                    )}
                                    <input
                                        type="text"
                                        {...register(`days.${dayIndex}.items.${itemIndex}.name`)}
                                        placeholder={
                                            isWorkout
                                                ? 'نام حرکت (مثلاً: پرس سینه هالتر روی نیمکت صاف)'
                                                : 'نام وعده یا خوراکی (مثلاً: صبحانه - جو دوسر و سفیده تخم‌مرغ)'
                                        }
                                        className="h-9 w-full rounded-xl border border-border/75 bg-background/80 px-3 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                                    />
                                </div>

                                {fields.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => remove(itemIndex)}
                                        aria-label="حذف آیتم"
                                        className="rounded-lg p-1.5 text-muted-foreground hover:bg-destructive/12 hover:text-destructive"
                                    >
                                        <Trash2 className="size-3.5"/>
                                    </button>
                                )}
                            </div>

                            {itemError?.name && (
                                <p className="mt-1 text-[11px] text-destructive">
                                    {itemError.name.message}
                                </p>
                            )}

                            {isWorkout ? (
                                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                                    <div>
                                        <label className="mb-1 block text-[10px] font-bold text-muted-foreground">
                                            تعداد ست
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`days.${dayIndex}.items.${itemIndex}.sets`)}
                                            placeholder="4"
                                            className="h-9 w-full rounded-xl border border-border/75 bg-background/70 px-3 text-xs font-semibold"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-[10px] font-bold text-muted-foreground">
                                            تکرار
                                        </label>
                                        <input
                                            type="text"
                                            {...register(`days.${dayIndex}.items.${itemIndex}.reps`)}
                                            placeholder="10-12"
                                            className="h-9 w-full rounded-xl border border-border/75 bg-background/70 px-3 text-xs font-semibold"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-[10px] font-bold text-muted-foreground">
                                            استراحت (ثانیه)
                                        </label>
                                        <input
                                            type="number"
                                            {...register(
                                                `days.${dayIndex}.items.${itemIndex}.restSeconds`,
                                                {
                                                    setValueAs: (v) =>
                                                        v === '' || Number.isNaN(Number(v))
                                                            ? undefined
                                                            : Number(v),
                                                },
                                            )}
                                            placeholder="90"
                                            className="h-9 w-full rounded-xl border border-border/75 bg-background/70 px-3 text-xs font-semibold"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            className="mb-1 flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                                            <Video className="size-3 text-primary"/>
                                            <span>لینک ویدیو آموزشی</span>
                                        </label>
                                        <input
                                            type="url"
                                            dir="ltr"
                                            {...register(
                                                `days.${dayIndex}.items.${itemIndex}.videoUrl`,
                                            )}
                                            placeholder="https://youtube.com/..."
                                            className="h-9 w-full rounded-xl border border-border/75 bg-background/70 px-3 text-left text-xs"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                    <div>
                                        <label
                                            className="mb-1 flex items-center gap-1 text-[10px] font-bold text-muted-foreground">
                                            <Flame className="size-3 text-amber-500"/>
                                            <span>کالری تخمینی (kcal)</span>
                                        </label>
                                        <input
                                            type="number"
                                            {...register(
                                                `days.${dayIndex}.items.${itemIndex}.calories`,
                                                {
                                                    setValueAs: (v) =>
                                                        v === '' || Number.isNaN(Number(v))
                                                            ? undefined
                                                            : Number(v),
                                                },
                                            )}
                                            placeholder="450"
                                            className="h-9 w-full rounded-xl border border-border/75 bg-background/70 px-3 text-xs font-semibold"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-[10px] font-bold text-muted-foreground">
                                            درشت‌مغذی‌ها (پروتئین / کربوهیدرات / چربی)
                                        </label>
                                        <input
                                            type="text"
                                            {...register(
                                                `days.${dayIndex}.items.${itemIndex}.macros`,
                                            )}
                                            placeholder="مثلاً: 40g پروتئین / 50g کربوهیدرات"
                                            className="h-9 w-full rounded-xl border border-border/75 bg-background/70 px-3 text-xs font-semibold"
                                        />
                                    </div>
                                </div>
                            )}

                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    {...register(`days.${dayIndex}.items.${itemIndex}.notes`)}
                                    placeholder={
                                        isWorkout
                                            ? 'توضیحات اجرا (مثلاً: تمرکز روی بخش منفی حرکت ۳ ثانیه)'
                                            : 'جزئیات وعده یا جایگزین‌های مجاز...'
                                    }
                                    className="h-9 w-full rounded-xl border border-border/65 bg-background/50 px-3 text-[11px] text-muted-foreground focus:border-primary focus:text-foreground focus:outline-none"
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}