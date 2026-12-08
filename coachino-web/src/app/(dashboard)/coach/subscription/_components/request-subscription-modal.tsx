'use client';

import {useEffect, useState} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {CheckCircle2, CreditCard, FileUp, Loader2, Receipt, X,} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useRequestSubscription} from '@/hooks/subscriptions';
import {getApiErrorMessage} from '@/lib/api-error';
import {type RequestSubscriptionFormValues, requestSubscriptionSchema,} from '@/schemas/subscription.schema';
import {uploadFile} from '@/services/uploads.service';
import type {PlatformPlan} from '@/types/subscription.types';

interface RequestSubscriptionModalProps {
    plan: PlatformPlan | null;
    onClose: () => void;
}

function resolvePlanTitle(plan: PlatformPlan): string {
    const raw = plan as unknown as Record<string, unknown>;
    return String(raw.name ?? raw.title ?? 'پلن اشتراک');
}

function resolvePlanPrice(plan: PlatformPlan): number {
    const raw = plan as unknown as Record<string, unknown>;
    const val = raw.priceToman ?? raw.price ?? 0;
    return Number(val) || 0;
}

export function RequestSubscriptionModal({
                                             plan,
                                             onClose,
                                         }: RequestSubscriptionModalProps) {
    const requestSub = useRequestSubscription();
    const [isUploading, setIsUploading] = useState(false);
    const [uploadedFileName, setUploadedFileName] = useState<string>('');

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: {errors},
    } = useForm<RequestSubscriptionFormValues>({
        resolver: zodResolver(requestSubscriptionSchema),
        defaultValues: {
            planId: '',
            receiptUrl: '',
            trackingCode: '',
        },
    });

    const receiptUrl = watch('receiptUrl');

    useEffect(() => {
        if (plan) {
            reset({
                planId: plan.id,
                receiptUrl: '',
                trackingCode: '',
            });
            setUploadedFileName('');
        }
    }, [plan, reset]);

    if (!plan) return null;

    const planTitle = resolvePlanTitle(plan);
    const planPrice = resolvePlanPrice(plan);
    const isKnownFree =
        planPrice === 0 &&
        ((plan as unknown as Record<string, unknown>).price !== undefined ||
            (plan as unknown as Record<string, unknown>).priceToman !== undefined);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error('حداکثر حجم مجاز فایل ۵ مگابایت است.');
            return;
        }

        try {
            setIsUploading(true);
            const uploaded = await uploadFile(file, 'receipts');
            setValue('receiptUrl', uploaded.url, {shouldValidate: true});
            setUploadedFileName(uploaded.originalName || file.name);
            toast.success('تصویر فیش واریزی با موفقیت آپلود شد.');
        } catch (err) {
            toast.error(
                getApiErrorMessage(err, 'خطا در آپلود فایل رسید. دوباره تلاش کنید.'),
            );
        } finally {
            setIsUploading(false);
        }
    };

    const onSubmit = (values: RequestSubscriptionFormValues) => {
        if (!isKnownFree && !values.receiptUrl?.trim()) {
            toast.error('لطفاً ابتدا تصویر یا PDF فیش واریزی را آپلود کنید.');
            return;
        }

        requestSub.mutate(
            {
                planId: plan.id,
                ...(values.receiptUrl?.trim()
                    ? {receiptUrl: values.receiptUrl.trim()}
                    : {}),
                ...(values.trackingCode?.trim()
                    ? {trackingCode: values.trackingCode.trim()}
                    : {}),
            },
            {
                onSuccess: () => {
                    toast.success(
                        isKnownFree
                            ? 'پلن رایگان با موفقیت فعال شد.'
                            : 'درخواست اشتراک و فیش واریزی ثبت شد و پس از تایید مدیریت فعال می‌گردد.',
                    );
                    onClose();
                },
                onError: (err) => {
                    toast.error(
                        getApiErrorMessage(err, 'خطا در ثبت درخواست اشتراک.'),
                    );
                },
            },
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <div
                className="relative z-10 w-full max-w-lg rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/65 pb-4">
                    <div className="flex items-center gap-2.5">
                        <div
                            className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                            <CreditCard className="size-5"/>
                        </div>
                        <div>
                            <h3 className="text-base font-black text-foreground">
                                خرید / تمدید اشتراک ({planTitle})
                            </h3>
                            <p className="text-[11px] font-semibold text-muted-foreground">
                                {planPrice > 0
                                    ? `مبلغ قابل پرداخت: ${new Intl.NumberFormat('fa-IR').format(planPrice)} تومان • `
                                    : ''}
                                ظرفیت {plan.maxClients} شاگرد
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
                            آپلود تصویر یا PDF فیش واریزی (حداکثر ۵ مگابایت){' '}
                            {!isKnownFree && '*'}
                        </label>

                        <label
                            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/80 bg-background/60 p-5 text-center transition-colors hover:border-primary/50">
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={handleFileChange}
                                disabled={isUploading}
                                className="hidden"
                            />

                            {isUploading ? (
                                <>
                                    <Loader2 className="size-6 animate-spin text-primary"/>
                                    <span className="text-xs font-bold text-muted-foreground">
                    در حال آپلود رسید پرداخت...
                  </span>
                                </>
                            ) : receiptUrl ? (
                                <>
                                    <CheckCircle2 className="size-6 text-emerald-500"/>
                                    <span className="text-xs font-extrabold text-emerald-500">
                    فیش با موفقیت بارگذاری شد
                  </span>
                                    {uploadedFileName && (
                                        <span className="text-[11px] text-muted-foreground">
                      {uploadedFileName}
                    </span>
                                    )}
                                </>
                            ) : (
                                <>
                                    <FileUp className="size-6 text-primary"/>
                                    <span className="text-xs font-bold text-foreground">
                    برای انتخاب تصویر رسید یا فایل PDF کلیک کنید
                  </span>
                                    <span className="text-[11px] text-muted-foreground">
                    فرمت‌های مجاز: JPG, PNG, WEBP, PDF
                  </span>
                                </>
                            )}
                        </label>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            شماره پیگیری / ارجاع بانکی (اختیاری)
                        </label>
                        <input
                            type="text"
                            dir="ltr"
                            {...register('trackingCode')}
                            placeholder="9845123654"
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-left text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.trackingCode && (
                            <p className="text-[11px] text-destructive">
                                {errors.trackingCode.message}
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
                            disabled={requestSub.isPending || isUploading}
                            className="h-10 rounded-xl px-5 text-xs font-black"
                        >
                            {requestSub.isPending ? (
                                <Loader2 className="size-4 animate-spin"/>
                            ) : (
                                <Receipt className="size-4"/>
                            )}
                            <span>
                {isKnownFree ? 'فعالسازی پلن' : 'ثبت درخواست و ارسال رسید'}
              </span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}