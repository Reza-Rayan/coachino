'use client';

import {useEffect, useState} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {Bot, Loader2, Plus, Save, Sparkles, X} from 'lucide-react';
import {useFieldArray, useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useCreateProgram, useGenerateAiProgramDraft, useUpdateProgram,} from '@/hooks/programs';
import {getApiErrorMessage} from '@/lib/api-error';
import {programFormSchema, type ProgramFormValues,} from '@/schemas/program.schema';
import type {CoachClientRelationship} from '@/types/coaching.types';
import type {Program} from '@/types/program.types';
import {ProgramDayEditor} from './program-day-editor';

interface ProgramBuilderModalProps {
    open: boolean;
    onClose: () => void;
    programType: 'WORKOUT' | 'DIET';
    clients: CoachClientRelationship[];
    defaultClientId?: string;
    defaultIsTemplate?: boolean;
    editingProgram?: Program | null;
}

export function ProgramBuilderModal({
                                        open,
                                        onClose,
                                        programType,
                                        clients,
                                        defaultClientId = '',
                                        defaultIsTemplate = false,
                                        editingProgram = null,
                                    }: ProgramBuilderModalProps) {
    const createProgram = useCreateProgram();
    const updateProgram = useUpdateProgram();
    const generateAiDraft = useGenerateAiProgramDraft();

    const [aiPanelOpen, setAiPanelOpen] = useState(false);
    const [aiDaysCount, setAiDaysCount] = useState(4);
    const [aiPrompt, setAiPrompt] = useState('');

    const isWorkout = programType === 'WORKOUT';
    const isEditing = Boolean(editingProgram);

    const {
        control,
        register,
        handleSubmit,
        watch,
        reset,
        formState: {errors},
    } = useForm<ProgramFormValues>({
        resolver: zodResolver(programFormSchema),
        defaultValues: {
            title: '',
            type: programType,
            isTemplate: defaultIsTemplate,
            clientId: defaultClientId,
            description: '',
            days: [
                {
                    dayNumber: 1,
                    title: isWorkout ? 'روز اول' : 'روز اول برنامه غذایی',
                    items: [
                        {
                            name: '',
                            sets: isWorkout ? '4' : '',
                            reps: isWorkout ? '10-12' : '',
                            restSeconds: isWorkout ? 90 : undefined,
                            calories: !isWorkout ? 450 : undefined,
                            macros: '',
                            notes: '',
                            videoUrl: '',
                        },
                    ],
                },
            ],
        },
    });

    const {
        fields: dayFields,
        append: appendDay,
        remove: removeDay,
    } = useFieldArray({
        control,
        name: 'days',
    });

    const isTemplate = watch('isTemplate');
    const selectedClientId = watch('clientId');

    useEffect(() => {
        if (!open) return;

        setAiPanelOpen(false);
        setAiDaysCount(4);
        setAiPrompt('');

        if (editingProgram) {
            reset({
                title: editingProgram.title,
                type: programType,
                isTemplate: editingProgram.isTemplate,
                clientId: editingProgram.clientId ?? '',
                description: editingProgram.description ?? '',
                days:
                    editingProgram.days?.length > 0
                        ? editingProgram.days.map((d, dIdx) => ({
                            dayNumber: d.dayNumber || dIdx + 1,
                            title: d.title,
                            items: d.items.map((item) => ({
                                name: item.name,
                                sets: item.sets ?? '',
                                reps: item.reps ?? '',
                                restSeconds: item.restSeconds,
                                calories: item.calories,
                                macros: item.macros ?? '',
                                notes: item.notes ?? '',
                                videoUrl: item.videoUrl ?? '',
                            })),
                        }))
                        : [
                            {
                                dayNumber: 1,
                                title: 'روز اول',
                                items: [{name: ''}],
                            },
                        ],
            });
        } else {
            reset({
                title: '',
                type: programType,
                isTemplate: defaultIsTemplate,
                clientId: defaultClientId,
                description: '',
                days: [
                    {
                        dayNumber: 1,
                        title: isWorkout ? 'روز اول' : 'روز اول برنامه غذایی',
                        items: [
                            {
                                name: '',
                                sets: isWorkout ? '4' : '',
                                reps: isWorkout ? '10-12' : '',
                                restSeconds: isWorkout ? 90 : undefined,
                                calories: !isWorkout ? 450 : undefined,
                                macros: '',
                                notes: '',
                                videoUrl: '',
                            },
                        ],
                    },
                ],
            });
        }
    }, [
        open,
        editingProgram,
        programType,
        defaultClientId,
        defaultIsTemplate,
        isWorkout,
        reset,
    ]);

    if (!open) return null;

    const handleGenerateAi = () => {
        if (!selectedClientId) {
            toast.error('برای استفاده از هوش مصنوعی ابتدا شاگرد را انتخاب کنید.');
            return;
        }

        if (!Number.isInteger(aiDaysCount) || aiDaysCount < 1 || aiDaysCount > 7) {
            toast.error('تعداد روزهای برنامه باید بین ۱ تا ۷ روز باشد.');
            return;
        }

        if (aiPrompt.trim().length < 5) {
            toast.error('لطفاً توضیحات کوتاه درباره هدف و شرایط شاگرد بنویسید.');
            return;
        }

        generateAiDraft.mutate(
            {
                clientId: selectedClientId,
                type: programType,
                daysCount: aiDaysCount,
                coachPrompt: aiPrompt.trim(),
            },
            {
                onSuccess: (draft) => {
                    reset({
                        title: draft.title || 'برنامه پیشنهادی هوشمند',
                        type: programType,
                        isTemplate: false,
                        clientId: selectedClientId,
                        description: draft.description ?? '',
                        days:
                            draft.days?.length > 0
                                ? draft.days.map((d, idx) => ({
                                    dayNumber: d.dayNumber || idx + 1,
                                    title: d.title,
                                    items: d.items.map((it) => ({
                                        name: it.name,
                                        sets: it.sets ?? '',
                                        reps: it.reps ?? '',
                                        restSeconds: it.restSeconds,
                                        calories: it.calories,
                                        macros: it.macros ?? '',
                                        notes: it.notes ?? '',
                                        videoUrl: it.videoUrl ?? '',
                                    })),
                                }))
                                : [],
                    });
                    setAiPanelOpen(false);
                    toast.success(
                        'پیش‌نویس برنامه توسط هوش مصنوعی تولید شد. قبل از ذخیره می‌توانید آن را ویرایش کنید.',
                    );
                },
                onError: (err) => {
                    toast.error(
                        getApiErrorMessage(
                            err,
                            'خطا در تولید پیش‌نویس هوشمند. دوباره تلاش کنید.',
                        ),
                    );
                },
            },
        );
    };

    const onSubmit = (values: ProgramFormValues) => {
        const normalizedDays = values.days.map((day, dIdx) => ({
            dayNumber: dIdx + 1,
            title: day.title.trim(),
            items: day.items.map((item) => ({
                name: item.name.trim(),
                ...(isWorkout
                    ? {
                        sets: item.sets?.trim() || undefined,
                        reps: item.reps?.trim() || undefined,
                        restSeconds: item.restSeconds,
                        videoUrl: item.videoUrl?.trim() || undefined,
                    }
                    : {
                        calories: item.calories,
                        macros: item.macros?.trim() || undefined,
                    }),
                notes: item.notes?.trim() || undefined,
            })),
        }));

        if (isEditing && editingProgram) {
            updateProgram.mutate(
                {
                    id: editingProgram.id,
                    payload: {
                        title: values.title.trim(),
                        type: programType,
                        description: values.description?.trim() || undefined,
                        days: normalizedDays,
                    },
                },
                {
                    onSuccess: () => {
                        toast.success('برنامه با موفقیت بروزرسانی شد.');
                        onClose();
                    },
                    onError: (err) => {
                        toast.error(getApiErrorMessage(err, 'خطا در ویرایش برنامه.'));
                    },
                },
            );
            return;
        }

        createProgram.mutate(
            {
                title: values.title.trim(),
                type: programType,
                isTemplate: values.isTemplate,
                clientId: values.isTemplate ? undefined : values.clientId || undefined,
                description: values.description?.trim() || undefined,
                days: normalizedDays,
            },
            {
                onSuccess: () => {
                    toast.success(
                        values.isTemplate
                            ? 'قالب جدید با موفقیت ذخیره شد.'
                            : 'برنامه اختصاصی برای شاگرد ثبت و ارسال شد.',
                    );
                    onClose();
                },
                onError: (err) => {
                    toast.error(
                        getApiErrorMessage(
                            err,
                            'خطا در ثبت برنامه. لطفاً اطلاعات را بررسی کنید.',
                        ),
                    );
                },
            },
        );
    };

    const isSubmitting = createProgram.isPending || updateProgram.isPending;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <div
                className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-border/80 bg-card text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                    <div>
                        <h2 className="text-base font-black text-foreground sm:text-lg">
                            {isEditing
                                ? `ویرایش ${isWorkout ? 'برنامه تمرینی' : 'برنامه تغذیه'}`
                                : isWorkout
                                    ? 'طراحی برنامه تمرینی جدید'
                                    : 'طراحی برنامه تغذیه جدید'}
                        </h2>
                        <p className="text-[11px] text-muted-foreground">
                            برنامه را به تفکیک روزها طراحی کنید یا از دستیار هوشمند کمک بگیرید.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        {!isEditing && !isTemplate && (
                            <Button
                                type="button"
                                variant="secondary"
                                size="sm"
                                onClick={() => setAiPanelOpen((prev) => !prev)}
                                className="h-9 rounded-xl px-3.5 text-xs font-extrabold"
                            >
                                <Sparkles className="size-3.5"/>
                                <span>تولید پیش‌نویس با AI</span>
                            </Button>
                        )}

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="بستن"
                            className="rounded-xl p-2 text-muted-foreground hover:bg-muted"
                        >
                            <X className="size-4"/>
                        </button>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex-1 space-y-5 overflow-y-auto p-6"
                >
                    {aiPanelOpen && (
                        <div className="rounded-3xl border border-primary/35 bg-primary/8 p-4 sm:p-5">
                            <div className="flex items-center gap-2 text-xs font-black text-primary">
                                <Bot className="size-4"/>
                                <span>
                  دستیار هوشمند طراحی {isWorkout ? 'تمرین' : 'رژیم غذایی'} (بر
                  اساس پرونده ارزیابی شاگرد)
                </span>
                            </div>

                            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-4">
                                <div>
                                    <label className="mb-1 block text-[11px] font-bold text-foreground">
                                        تعداد روزهای برنامه (۱ تا ۷)
                                    </label>
                                    <input
                                        type="number"
                                        min={1}
                                        max={7}
                                        value={aiDaysCount}
                                        onChange={(e) => {
                                            const raw = e.target.value;
                                            if (raw === '') {
                                                setAiDaysCount(1);
                                                return;
                                            }
                                            const parsed = Number(raw);
                                            if (!Number.isNaN(parsed)) {
                                                setAiDaysCount(Math.min(7, Math.max(1, parsed)));
                                            }
                                        }}
                                        className="h-10 w-full rounded-xl border border-border/80 bg-card px-3 text-xs font-bold"
                                    />
                                </div>

                                <div className="sm:col-span-3">
                                    <label className="mb-1 block text-[11px] font-bold text-foreground">
                                        دستورالعمل مربی برای هوش مصنوعی
                                    </label>
                                    <input
                                        type="text"
                                        value={aiPrompt}
                                        onChange={(e) => setAiPrompt(e.target.value)}
                                        placeholder={
                                            isWorkout
                                                ? 'مثلاً: تمرکز روی عضلات سرشانه و زیربغل، سطح متوسط، بدون حرکات پرفشار روی کمر'
                                                : 'مثلاً: رژیم کاهش وزن ملایم با پروتئین بالا و حذف قندهای مصنوعی'
                                        }
                                        className="h-10 w-full rounded-xl border border-border/80 bg-card px-3.5 text-xs"
                                    />
                                </div>
                            </div>

                            <div className="mt-3 flex justify-end">
                                <Button
                                    type="button"
                                    size="sm"
                                    disabled={generateAiDraft.isPending}
                                    onClick={handleGenerateAi}
                                    className="h-9 rounded-xl px-4 text-xs font-bold"
                                >
                                    {generateAiDraft.isPending ? (
                                        <Loader2 className="size-3.5 animate-spin"/>
                                    ) : (
                                        <Sparkles className="size-3.5"/>
                                    )}
                                    <span>ساخت خودکار پیش‌نویس</span>
                                </Button>
                            </div>
                        </div>
                    )}

                    {!isEditing && (
                        <label
                            className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-border/75 bg-background/60 px-4 py-3 text-xs font-bold text-foreground">
                            <input
                                type="checkbox"
                                {...register('isTemplate')}
                                className="size-4 rounded accent-primary"
                            />
                            <span>
                ذخیره به‌عنوان قالب آماده (Template) برای استفاده مجدد برای
                سایر شاگردان
              </span>
                        </label>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                عنوان برنامه *
                            </label>
                            <input
                                type="text"
                                {...register('title')}
                                placeholder={
                                    isWorkout
                                        ? 'مثلاً: برنامه ۴ روزه هایپرتروفی - فاز اول'
                                        : 'مثلاً: رژیم ۲۲۰۰ کالری خشک کردن عضلات'
                                }
                                className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                            />
                            {errors.title && (
                                <p className="text-[11px] text-destructive">
                                    {errors.title.message}
                                </p>
                            )}
                        </div>

                        {!isTemplate && !isEditing && (
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-foreground">
                                    انتخاب شاگرد *
                                </label>
                                <select
                                    {...register('clientId')}
                                    className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                                >
                                    <option value="">یک شاگرد را انتخاب کنید...</option>
                                    {clients.map((rel) => (
                                        <option key={rel.client.id} value={rel.client.id}>
                                            {rel.client.fullName?.trim() || rel.client.phone} (
                                            {rel.client.phone})
                                        </option>
                                    ))}
                                </select>
                                {errors.clientId && (
                                    <p className="text-[11px] text-destructive">
                                        {errors.clientId.message}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            توضیحات کلی و نکات مهم مربی
                        </label>
                        <textarea
                            rows={2}
                            {...register('description')}
                            placeholder={
                                isWorkout
                                    ? 'مثلاً: گرم کردن ۱۰ دقیقه‌ای قبل از شروع هر جلسه الزامی است.'
                                    : 'مثلاً: مصرف حداقل ۳ لیتر آب در طول روز و رعایت زمان‌بندی وعده‌ها.'
                            }
                            className="w-full rounded-xl border border-border/80 bg-background/80 p-3 text-xs text-foreground focus:border-primary focus:outline-none"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black text-foreground">
                                روزهای برنامه ({dayFields.length} روز)
                            </h3>

                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                    appendDay({
                                        dayNumber: dayFields.length + 1,
                                        title: `روز ${dayFields.length + 1}`,
                                        items: [
                                            {
                                                name: '',
                                                sets: isWorkout ? '4' : '',
                                                reps: isWorkout ? '10-12' : '',
                                                restSeconds: isWorkout ? 90 : undefined,
                                                calories: !isWorkout ? 450 : undefined,
                                                macros: '',
                                                notes: '',
                                                videoUrl: '',
                                            },
                                        ],
                                    })
                                }
                                className="h-9 rounded-xl px-3.5 text-xs font-bold"
                            >
                                <Plus className="size-3.5"/>
                                <span>افزودن روز جدید</span>
                            </Button>
                        </div>

                        {dayFields.map((dayField, dayIndex) => (
                            <ProgramDayEditor
                                key={dayField.id}
                                dayIndex={dayIndex}
                                programType={programType}
                                control={control}
                                register={register}
                                errors={errors}
                                canRemoveDay={dayFields.length > 1}
                                onRemoveDay={() => removeDay(dayIndex)}
                            />
                        ))}
                    </div>

                    <div className="flex items-center justify-end gap-2.5 border-t border-border/70 pt-4">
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
                            disabled={isSubmitting}
                            className="h-10 rounded-xl px-6 text-xs font-black"
                        >
                            {isSubmitting ? (
                                <Loader2 className="size-4 animate-spin"/>
                            ) : (
                                <Save className="size-4"/>
                            )}
                            <span>
                {isEditing
                    ? 'ذخیره تغییرات'
                    : isTemplate
                        ? 'ذخیره قالب آماده'
                        : 'ثبت و ارسال برنامه'}
              </span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}