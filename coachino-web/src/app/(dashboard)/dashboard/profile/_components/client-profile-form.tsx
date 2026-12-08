'use client';

import {useEffect, useState} from 'react';
import {Calendar, CheckCircle2, Loader2, Lock, Phone, Save, Shield, User,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useUpdateMe} from '@/hooks/users';
import {useAuthStore} from '@/stores/auth.store';
import {ProfileAvatarUploader} from './profile-avatar-uploader';

function formatPersianDate(isoDate?: string | null): string {
    if (!isoDate) return '—';
    try {
        return new Intl.DateTimeFormat('fa-IR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(new Date(isoDate));
    } catch {
        return '—';
    }
}

function getRoleLabel(role?: string): string {
    switch (role) {
        case 'CLIENT':
            return 'ورزشکار (شاگرد)';
        case 'COACH':
            return 'مربی';
        case 'ADMIN':
            return 'مدیر سیستم';
        default:
            return role || 'کاربر کوچینو';
    }
}

export function ClientProfileForm() {
    const user = useAuthStore((s) => s.user);
    const setUser = useAuthStore((s) => s.setUser);

    const [fullName, setFullName] = useState('');
    const [avatarUrl, setAvatarUrl] = useState<string | undefined>(undefined);
    const [savedSuccess, setSavedSuccess] = useState(false);

    const {mutateAsync, isPending, isError} = useUpdateMe();

    useEffect(() => {
        if (!user) return;
        setFullName(user.fullName ?? '');
        setAvatarUrl(user.avatarUrl ?? undefined);
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSavedSuccess(false);

        const payload = {
            fullName: fullName.trim(),
            avatarUrl: avatarUrl || undefined,
        };

        const updatedUser = await mutateAsync(payload);

        if (user) {
            setUser({
                ...user,
                ...(updatedUser ?? {}),
                fullName: payload.fullName,
                avatarUrl: payload.avatarUrl ?? null,
            });
        }

        setSavedSuccess(true);
        setTimeout(() => {
            setSavedSuccess(false);
        }, 3000);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-[2rem] border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:p-7"
        >
            <ProfileAvatarUploader
                fullName={fullName}
                avatarUrl={avatarUrl}
                onChange={setAvatarUrl}
            />

            <div className="space-y-4 border-t border-border/65 pt-5">
                <h2 className="text-sm font-black text-foreground">
                    اطلاعات قابل ویرایش
                </h2>

                <div className="space-y-1.5">
                    <label
                        htmlFor="fullName"
                        className="flex items-center gap-1.5 text-xs font-bold text-foreground"
                    >
                        <User className="size-3.5 text-primary"/>
                        <span>نام و نام خانوادگی</span>
                    </label>
                    <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="مثلاً: رضا حسین‌زاده"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-11 w-full rounded-xl border border-border/80 bg-background/70 px-3.5 text-xs font-semibold text-foreground outline-none transition-colors focus:border-primary sm:max-w-md"
                    />
                </div>
            </div>

            <div className="space-y-4 border-t border-border/65 pt-5">
                <div className="flex items-center gap-2">
                    <Lock className="size-3.5 text-muted-foreground"/>
                    <h2 className="text-sm font-black text-foreground">
                        اطلاعات سیستمی حساب (غیرقابل تغییر)
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="space-y-1.5">
                        <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                            <Phone className="size-3.5"/>
                            <span>شماره موبایل</span>
                        </label>
                        <input
                            type="text"
                            dir="ltr"
                            disabled
                            value={user?.phone ?? '—'}
                            className="h-10 w-full cursor-not-allowed rounded-xl border border-border/60 bg-muted/40 px-3.5 text-xs font-semibold text-muted-foreground opacity-80"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                            <Shield className="size-3.5"/>
                            <span>نقش کاربری</span>
                        </label>
                        <input
                            type="text"
                            disabled
                            value={getRoleLabel(user?.role)}
                            className="h-10 w-full cursor-not-allowed rounded-xl border border-border/60 bg-muted/40 px-3.5 text-xs font-semibold text-muted-foreground opacity-80"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
                            <Calendar className="size-3.5"/>
                            <span>تاریخ عضویت</span>
                        </label>
                        <input
                            type="text"
                            disabled
                            value={formatPersianDate(user?.createdAt)}
                            className="h-10 w-full cursor-not-allowed rounded-xl border border-border/60 bg-muted/40 px-3.5 text-xs font-semibold text-muted-foreground opacity-80"
                        />
                    </div>
                </div>
            </div>

            {isError && (
                <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-bold text-destructive">
                    به‌روزرسانی اطلاعات پروفایل با خطا مواجه شد. لطفاً دوباره تلاش کنید.
                </p>
            )}

            {savedSuccess && (
                <div
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/12 px-3.5 py-2.5 text-xs font-bold text-emerald-500">
                    <CheckCircle2 className="size-4 shrink-0"/>
                    <span>اطلاعات پروفایل شما با موفقیت ذخیره شد.</span>
                </div>
            )}

            <div className="flex items-center justify-end border-t border-border/65 pt-4">
                <Button
                    type="submit"
                    disabled={isPending || !fullName.trim()}
                    className="h-10 rounded-xl px-6 text-xs font-black"
                >
                    {isPending ? (
                        <Loader2 className="size-4 animate-spin"/>
                    ) : (
                        <Save className="size-4"/>
                    )}
                    <span>ذخیره تغییرات پروفایل</span>
                </Button>
            </div>
        </form>
    );
}