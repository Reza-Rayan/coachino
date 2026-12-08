'use client';

import {type ChangeEvent, useEffect, useRef} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {CreditCard, ImagePlus, Loader2, Save, Sparkles, Trash2,} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useUploadFile} from '@/hooks/use-upload-file';
import {useUpsertCoachProfile} from '@/hooks/users/use-upsert-coach-profile';
import {type CoachProfileDetailsFormValues, coachProfileDetailsSchema,} from '@/schemas/coach-profile.schema';
import {useAuthStore} from '@/stores/auth.store';
import type {CoachProfile} from '@/types/user.types';

interface CoachProfileDetailsFormProps {
    coachProfile?: CoachProfile | null;
}

export function CoachProfileDetailsForm({
                                            coachProfile,
                                        }: CoachProfileDetailsFormProps) {
    const logoInputRef = useRef<HTMLInputElement>(null);
    const storeUser = useAuthStore((s) => s.user);
    const setUser = useAuthStore((s) => s.setUser);
    const upsertProfile = useUpsertCoachProfile();
    const uploadLogo = useUploadFile();

    const currentProfile = coachProfile ?? storeUser?.coachProfile;

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: {errors},
    } = useForm<CoachProfileDetailsFormValues>({
        resolver: zodResolver(coachProfileDetailsSchema),
        defaultValues: {
            slug: currentProfile?.slug ?? '',
            bio: currentProfile?.bio ?? '',
            brandLogoUrl: currentProfile?.brandLogoUrl ?? '',
            cardNumber: currentProfile?.cardNumber ?? '',
            cardOwnerName: currentProfile?.cardOwnerName ?? '',
        },
    });

    useEffect(() => {
        if (!currentProfile) return;
        reset({
            slug: currentProfile.slug ?? '',
            bio: currentProfile.bio ?? '',
            brandLogoUrl: currentProfile.brandLogoUrl ?? '',
            cardNumber: currentProfile.cardNumber ?? '',
            cardOwnerName: currentProfile.cardOwnerName ?? '',
        });
    }, [currentProfile, reset]);

    const brandLogoUrl = watch('brandLogoUrl');

    const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        uploadLogo.mutate(
            {file, folder: 'brands'},
            {
                onSuccess: (res) => {
                    setValue('brandLogoUrl', res.url, {
                        shouldDirty: true,
                        shouldValidate: true,
                    });
                    toast.success('لوگو آپلود شد. برای ثبت نهایی دکمه ذخیره را بزنید.');
                },
            },
        );
        e.target.value = '';
    };

    const onSubmit = (values: CoachProfileDetailsFormValues) => {
        upsertProfile.mutate(
            {
                slug: values.slug.trim().toLowerCase(),
                bio: values.bio?.trim() || undefined,
                brandLogoUrl: values.brandLogoUrl || undefined,
                pricingPlans: currentProfile?.pricingPlans ?? [],
                cardNumber: values.cardNumber?.replace(/\s+/g, '').trim() || undefined,
                cardOwnerName: values.cardOwnerName?.trim() || undefined,
            },
            {
                onSuccess: (updatedUser) => {
                    setUser(updatedUser);
                    if (updatedUser.coachProfile) {
                        reset({
                            slug: updatedUser.coachProfile.slug ?? '',
                            bio: updatedUser.coachProfile.bio ?? '',
                            brandLogoUrl: updatedUser.coachProfile.brandLogoUrl ?? '',
                            cardNumber: updatedUser.coachProfile.cardNumber ?? '',
                            cardOwnerName: updatedUser.coachProfile.cardOwnerName ?? '',
                        });
                    }
                    toast.success('تنظیمات پروفایل مربیگری با موفقیت ذخیره شد.');
                },
                onError: () => {
                    toast.error('خطا در ذخیره پروفایل مربی. تکراری نبودن Slug را بررسی کنید.');
                },
            },
        );
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 rounded-3xl border border-border/75 bg-card/80 p-6 text-start"
        >
            <div className="flex items-center gap-2.5 border-b border-border/60 pb-4">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary/14 text-primary">
          <Sparkles className="size-4.5"/>
        </span>
                <div>
                    <h3 className="text-base font-black text-foreground">
                        مشخصات ویترین عمومی و برندینگ
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                        لینک اختصاصی، بیوگرافی و لوگوی تیم یا باشگاه شما
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                        شناسه اختصاصی لینک (Slug) *
                    </label>
                    <input
                        type="text"
                        dir="ltr"
                        {...register('slug')}
                        placeholder="reza-coach"
                        className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-left font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                    />
                    {errors.slug ? (
                        <p className="text-[11px] font-medium text-destructive">
                            {errors.slug.message}
                        </p>
                    ) : (
                        <p className="text-[10px] text-muted-foreground">
                            فقط حروف انگلیسی کوچک، اعداد و خط تیره (-)
                        </p>
                    )}
                </div>

                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                        لوگوی اختصاصی برند (اختیاری)
                    </label>
                    <div className="flex items-center gap-2.5">
                        {brandLogoUrl ? (
                            <div
                                className="flex h-11 flex-1 items-center justify-between rounded-xl border border-border/80 bg-background/80 px-3">
                                <div className="flex items-center gap-2">
                                    <img
                                        src={brandLogoUrl}
                                        alt="لوگوی برند"
                                        className="size-7 rounded-lg object-contain"
                                    />
                                    <span className="text-[11px] font-bold text-primary">
                    لوگو بارگذاری شده
                  </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setValue('brandLogoUrl', '', {shouldDirty: true})
                                    }
                                    title="حذف لوگو"
                                    className="text-muted-foreground hover:text-destructive"
                                >
                                    <Trash2 className="size-3.5"/>
                                </button>
                            </div>
                        ) : (
                            <button
                                type="button"
                                disabled={uploadLogo.isPending}
                                onClick={() => logoInputRef.current?.click()}
                                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-border/80 bg-background/60 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                            >
                                {uploadLogo.isPending ? (
                                    <Loader2 className="size-4 animate-spin text-primary"/>
                                ) : (
                                    <ImagePlus className="size-4"/>
                                )}
                                <span>انتخاب و آپلود لوگو</span>
                            </button>
                        )}

                        <input
                            ref={logoInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleLogoUpload}
                            className="hidden"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground">
                    بیوگرافی، افتخارات و تخصص‌ها
                </label>
                <textarea
                    rows={4}
                    {...register('bio')}
                    placeholder="معرفی کامل سوابق مربیگری، مدارک تحصیلی یا فدراسیونی و سبک کاری شما..."
                    className="w-full rounded-xl border border-border/80 bg-background/80 p-3.5 text-xs leading-relaxed text-foreground focus:border-primary focus:outline-none"
                />
                {errors.bio && (
                    <p className="text-[11px] font-medium text-destructive">
                        {errors.bio.message}
                    </p>
                )}
            </div>

            <div className="border-t border-border/60 pt-5">
                <div className="mb-4 flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-secondary/14 text-secondary">
            <CreditCard className="size-4.5"/>
          </span>
                    <div>
                        <h4 className="text-sm font-black text-foreground">
                            اطلاعات بانکی جهت واریز مستقیم شاگردان
                        </h4>
                        <p className="text-[11px] text-muted-foreground">
                            هنگام ثبت سفارش توسط ورزشکار، این شماره کارت نمایش داده می‌شود
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            شماره کارت بانکی
                        </label>
                        <input
                            type="text"
                            dir="ltr"
                            maxLength={19}
                            {...register('cardNumber')}
                            placeholder="6037997100000000"
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-left font-mono text-xs text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.cardNumber && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.cardNumber.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            نام و نام خانوادگی صاحب کارت
                        </label>
                        <input
                            type="text"
                            {...register('cardOwnerName')}
                            placeholder="نام صاحب حساب"
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.cardOwnerName && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.cardOwnerName.message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-2">
                <Button
                    type="submit"
                    size="lg"
                    disabled={upsertProfile.isPending}
                    className="h-11 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/20"
                >
                    {upsertProfile.isPending ? (
                        <Loader2 className="size-4 animate-spin"/>
                    ) : (
                        <Save className="size-4"/>
                    )}
                    <span>ذخیره تنظیمات پروفایل</span>
                </Button>
            </div>
        </form>
    );
}