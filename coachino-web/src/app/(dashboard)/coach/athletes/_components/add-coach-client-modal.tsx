'use client';

import {useEffect} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {Loader2, UserPlus, X} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useAddCoachClient} from '@/hooks/coaching';
import {type AddCoachClientFormValues, addCoachClientSchema,} from '@/schemas/coaching.schema';

interface AddCoachClientModalProps {
    open: boolean;
    onClose: () => void;
}

const DURATION_PRESETS = [
    {days: 15, label: '۱۵ روز'},
    {days: 30, label: '۱ ماه (۳۰ روز)'},
    {days: 60, label: '۲ ماه (۶۰ روز)'},
    {days: 90, label: '۳ ماه (۹۰ روز)'},
];

export function AddCoachClientModal({
                                        open,
                                        onClose,
                                    }: AddCoachClientModalProps) {
    const addClient = useAddCoachClient();

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: {errors},
    } = useForm<AddCoachClientFormValues>({
        resolver: zodResolver(addCoachClientSchema),
        defaultValues: {
            phone: '',
            fullName: '',
            durationDays: 30,
            coachNote: '',
        },
    });

    const selectedDuration = watch('durationDays');

    useEffect(() => {
        if (open) {
            reset({
                phone: '',
                fullName: '',
                durationDays: 30,
                coachNote: '',
            });
        }
    }, [open, reset]);

    if (!open) return null;

    const onSubmit = (values: AddCoachClientFormValues) => {
        addClient.mutate(
            {
                phone: values.phone.trim(),
                fullName: values.fullName?.trim() || undefined,
                durationDays: values.durationDays,
                coachNote: values.coachNote?.trim() || undefined,
            },
            {
                onSuccess: () => {
                    toast.success('شاگرد جدید با موفقیت به لیست شما اضافه شد.');
                    onClose();
                },
                onError: (err: unknown) => {
                    const message =
                        (err as { response?: { data?: { message?: string } } })?.response
                            ?.data?.message || 'خطا در افزودن شاگرد. ظرفیت پلن را بررسی کنید.';
                    toast.error(message);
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
                className="relative z-10 w-full max-w-lg rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/65 pb-4">
                    <div className="flex items-center gap-2.5">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
                            <UserPlus className="size-4"/>
                        </div>
                        <div>
                            <h3 className="text-base font-black text-foreground">
                                افزودن شاگرد جدید
                            </h3>
                            <p className="text-[11px] text-muted-foreground">
                                در صورت نداشتن حساب، اکانت شاگرد به‌صورت خودکار ساخته می‌شود.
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
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                شماره موبایل شاگرد *
                            </label>
                            <input
                                type="tel"
                                dir="ltr"
                                {...register('phone')}
                                placeholder="09123456789"
                                className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-left text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                            />
                            {errors.phone && (
                                <p className="text-[11px] font-medium text-destructive">
                                    {errors.phone.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                نام و نام خانوادگی (اختیاری)
                            </label>
                            <input
                                type="text"
                                {...register('fullName')}
                                placeholder="مثلاً: علی محمدی"
                                className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                            />
                            {errors.fullName && (
                                <p className="text-[11px] font-medium text-destructive">
                                    {errors.fullName.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-foreground">
                            مدت اعتبار دوره (روز) *
                        </label>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {DURATION_PRESETS.map((preset) => (
                                <button
                                    key={preset.days}
                                    type="button"
                                    onClick={() =>
                                        setValue('durationDays', preset.days, {
                                            shouldValidate: true,
                                        })
                                    }
                                    className={`rounded-xl border py-2 text-[11px] font-bold transition-colors ${
                                        selectedDuration === preset.days
                                            ? 'border-primary bg-primary/12 text-primary'
                                            : 'border-border/80 bg-background/60 text-muted-foreground hover:text-foreground'
                                    }`}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>

                        <input
                            type="number"
                            {...register('durationDays', {valueAsNumber: true})}
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.durationDays && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.durationDays.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            یادداشت اختصاصی مربی (اختیاری)
                        </label>
                        <textarea
                            rows={3}
                            {...register('coachNote')}
                            placeholder="مثلاً: هدف کاهش وزن - پرداخت کارت به کارت انجام شد"
                            className="w-full rounded-xl border border-border/80 bg-background/80 p-3 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.coachNote && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.coachNote.message}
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
                            disabled={addClient.isPending}
                            className="h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            {addClient.isPending ? (
                                <Loader2 className="size-4 animate-spin"/>
                            ) : (
                                <UserPlus className="size-3.5"/>
                            )}
                            <span>ثبت و افزودن شاگرد</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}