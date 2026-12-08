'use client';

import {useEffect} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {CalendarPlus, Loader2, X} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useExtendCoachClient} from '@/hooks/coaching';
import {type ExtendCoachClientFormValues, extendCoachClientSchema,} from '@/schemas/coaching.schema';
import type {CoachClientRelationship} from '@/types/coaching.types';

interface ExtendCoachClientModalProps {
    relationship: CoachClientRelationship | null;
    onClose: () => void;
}

const EXTEND_PRESETS = [15, 30, 60, 90];

export function ExtendCoachClientModal({
                                           relationship,
                                           onClose,
                                       }: ExtendCoachClientModalProps) {
    const extendClient = useExtendCoachClient();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: {errors},
    } = useForm<ExtendCoachClientFormValues>({
        resolver: zodResolver(extendCoachClientSchema),
        defaultValues: {
            additionalDays: 30,
            coachNote: '',
        },
    });

    const additionalDays = watch('additionalDays');

    useEffect(() => {
        if (relationship) {
            reset({
                additionalDays: 30,
                coachNote: '',
            });
        }
    }, [relationship, reset]);

    if (!relationship) return null;

    const clientName =
        relationship.client.fullName?.trim() || relationship.client.phone;

    const onSubmit = (values: ExtendCoachClientFormValues) => {
        extendClient.mutate(
            {
                relationshipId: relationship.id,
                payload: {
                    additionalDays: values.additionalDays,
                    coachNote: values.coachNote?.trim() || undefined,
                },
            },
            {
                onSuccess: () => {
                    toast.success(`دوره مربیگری ${clientName} با موفقیت تمدید شد.`);
                    onClose();
                },
                onError: () => {
                    toast.error('خطا در تمدید دوره شاگرد.');
                },
            },
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <div
                className="relative z-10 w-full max-w-md rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/65 pb-4">
                    <div className="flex items-center gap-2.5">
                        <div
                            className="flex size-9 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                            <CalendarPlus className="size-4"/>
                        </div>
                        <div>
                            <h3 className="text-base font-black text-foreground">
                                تمدید دوره مربیگری
                            </h3>
                            <p className="text-[11px] font-semibold text-muted-foreground">
                                شاگرد: {clientName}
                            </p>
                        </div>
                    </div>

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
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-foreground">
                            تعداد روزهای اضافه‌شونده *
                        </label>

                        <div className="grid grid-cols-4 gap-2">
                            {EXTEND_PRESETS.map((days) => (
                                <button
                                    key={days}
                                    type="button"
                                    onClick={() =>
                                        setValue('additionalDays', days, {shouldValidate: true})
                                    }
                                    className={`rounded-xl border py-2 text-xs font-bold transition-colors ${
                                        additionalDays === days
                                            ? 'border-primary bg-primary/12 text-primary'
                                            : 'border-border/80 bg-background/60 text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    +{days} روز
                                </button>
                            ))}
                        </div>

                        <input
                            type="number"
                            {...register('additionalDays', {valueAsNumber: true})}
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.additionalDays && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.additionalDays.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            یادداشت تمدید (اختیاری)
                        </label>
                        <textarea
                            rows={2}
                            {...register('coachNote')}
                            placeholder="مثلاً: تمدید دوره ماه دوم"
                            className="w-full rounded-xl border border-border/80 bg-background/80 p-3 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                        />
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
                            disabled={extendClient.isPending}
                            className="h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            {extendClient.isPending ? (
                                <Loader2 className="size-4 animate-spin"/>
                            ) : (
                                <CalendarPlus className="size-3.5"/>
                            )}
                            <span>تایید و تمدید</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}