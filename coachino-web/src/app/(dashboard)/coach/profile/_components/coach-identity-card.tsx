'use client';

import {type ChangeEvent, useEffect, useRef} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {Camera, Loader2, Phone, Save, UserCheck} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useUploadFile} from '@/hooks/use-upload-file';
import {useUpdateMe} from '@/hooks/users/use-update-me';
import {type CoachIdentityFormValues, coachIdentitySchema,} from '@/schemas/coach-profile.schema';
import {useAuthStore} from '@/stores/auth.store';
import type {User} from '@/types/user.types';

interface CoachIdentityCardProps {
    user?: User;
}

export function CoachIdentityCard({user}: CoachIdentityCardProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const storeUser = useAuthStore((s) => s.user);
    const setUser = useAuthStore((s) => s.setUser);
    const updateMe = useUpdateMe();
    const uploadAvatar = useUploadFile();

    const currentUser = user ?? storeUser;

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: {errors, isDirty},
    } = useForm<CoachIdentityFormValues>({
        resolver: zodResolver(coachIdentitySchema),
        defaultValues: {
            fullName:
                currentUser?.fullName?.replace(/\(.*?\)/g, '').trim() ?? '',
            avatarUrl: currentUser?.avatarUrl ?? '',
        },
    });

    useEffect(() => {
        if (!currentUser) return;
        reset({
            fullName: currentUser.fullName?.replace(/\(.*?\)/g, '').trim() ?? '',
            avatarUrl: currentUser.avatarUrl ?? '',
        });
    }, [currentUser, reset]);

    const avatarUrl = watch('avatarUrl');
    const fullName = watch('fullName');

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        uploadAvatar.mutate(
            { file, folder: 'avatars' },
            {
                onSuccess: (res) => {
                    setValue('avatarUrl', res.url, { shouldDirty: true });
                    updateMe.mutate(
                        {
                            fullName: fullName.trim() || undefined,
                            avatarUrl: res.url,
                        },
                        {
                            onSuccess: (updatedUser) => {
                                setUser(updatedUser);
                                toast.success('تصویر پروفایل آپلود و ذخیره شد.');
                            },
                        },
                    );
                },
            },
        );
        e.target.value = '';
    };

    const onSubmit = (values: CoachIdentityFormValues) => {
        updateMe.mutate(
            {
                fullName: values.fullName.trim(),
                avatarUrl: values.avatarUrl || undefined,
            },
            {
                onSuccess: (updatedUser) => {
                    setUser(updatedUser);
                    reset({
                        fullName:
                            updatedUser.fullName?.replace(/\(.*?\)/g, '').trim() ?? '',
                        avatarUrl: updatedUser.avatarUrl ?? '',
                    });
                    toast.success('اطلاعات کاربری ذخیره شد.');
                },
                onError: () => {
                    toast.error('خطا در ذخیره‌سازی اطلاعات کاربری.');
                },
            },
        );
    };

    const initials = (fullName || 'مربی').slice(0, 2);
    const isBusy = uploadAvatar.isPending || updateMe.isPending;

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-3xl border border-border/75 bg-card/80 p-6 text-start"
        >
            <div className="flex items-center gap-2.5 border-b border-border/60 pb-4">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary/14 text-primary">
          <UserCheck className="size-4.5"/>
        </span>
                <div>
                    <h3 className="text-base font-black text-foreground">
                        اطلاعات کاربری و تصویر پروفایل
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                        حداکثر حجم تصویر ۵ مگابایت (JPG, PNG, WEBP)
                    </p>
                </div>
            </div>

            <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative mx-auto shrink-0 sm:mx-0">
                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={fullName || 'تصویر مربی'}
                            className="size-20 rounded-2xl border-2 border-primary/40 object-cover shadow-md"
                        />
                    ) : (
                        <div
                            className="coachino-gradient flex size-20 items-center justify-center rounded-2xl text-xl font-black text-primary-foreground shadow-md">
                            {initials}
                        </div>
                    )}

                    <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => fileInputRef.current?.click()}
                        title="تغییر تصویر پروفایل"
                        className="absolute -bottom-2 -end-2 flex size-8 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-md transition-colors hover:border-primary hover:text-primary disabled:opacity-50"
                    >
                        {uploadAvatar.isPending ? (
                            <Loader2 className="size-3.5 animate-spin text-primary"/>
                        ) : (
                            <Camera className="size-3.5"/>
                        )}
                    </button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                </div>

                <div className="grid flex-1 grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            نام و نام خانوادگی نمایشی
                        </label>
                        <input
                            type="text"
                            {...register('fullName')}
                            placeholder="نام کامل مربی"
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                        />
                        {errors.fullName && (
                            <p className="text-[11px] font-medium text-destructive">
                                {errors.fullName.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-muted-foreground">
                            شماره موبایل ثبت‌شده
                        </label>
                        <div
                            className="flex h-11 items-center gap-2 rounded-xl border border-border/60 bg-background/45 px-3.5 font-mono text-xs text-muted-foreground">
                            <Phone className="size-3.5 text-primary"/>
                            <span dir="ltr">{currentUser?.phone || '—'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-5 flex justify-end">
                <Button
                    type="submit"
                    disabled={isBusy || !isDirty}
                    className="h-10 rounded-xl px-5 text-xs font-bold"
                >
                    {updateMe.isPending ? (
                        <Loader2 className="size-3.5 animate-spin"/>
                    ) : (
                        <Save className="size-3.5"/>
                    )}
                    <span>ذخیره اطلاعات کاربری</span>
                </Button>
            </div>
        </form>
    );
}