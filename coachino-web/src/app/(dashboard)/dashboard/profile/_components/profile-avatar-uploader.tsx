'use client';

import {useRef, useState} from 'react';
import {Camera, Loader2, Trash2} from 'lucide-react';
import {uploadFile} from '@/services/uploads.service';

interface ProfileAvatarUploaderProps {
    fullName: string;
    avatarUrl?: string;
    onChange: (url: string | undefined) => void;
}

export function ProfileAvatarUploader({
                                          fullName,
                                          avatarUrl,
                                          onChange,
                                      }: ProfileAvatarUploaderProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const initials = (fullName.trim() || 'کاربر').slice(0, 2);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('فقط فایل تصویری مجاز است.');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('حداکثر حجم تصویر پروفایل ۵ مگابایت است.');
            return;
        }

        setError(null);
        setIsUploading(true);

        try {
            const uploaded = await uploadFile(file, 'avatars');
            onChange(uploaded.url);
        } catch {
            setError('آپلود تصویر با خطا مواجه شد.');
        } finally {
            setIsUploading(false);
            if (inputRef.current) {
                inputRef.current.value = '';
            }
        }
    };

    return (
        <div
            className="flex flex-col items-start gap-4 rounded-2xl border border-border/75 bg-background/60 p-4 sm:flex-row sm:items-center">
            <div className="relative shrink-0">
                {avatarUrl ? (
                    <img
                        src={avatarUrl}
                        alt={fullName || 'تصویر پروفایل'}
                        className="size-20 rounded-2xl border border-border/80 object-cover"
                    />
                ) : (
                    <div
                        className="flex size-20 items-center justify-center rounded-2xl border border-primary/25 bg-primary/12 text-xl font-black text-primary">
                        {initials}
                    </div>
                )}

                <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => inputRef.current?.click()}
                    aria-label="تغییر تصویر پروفایل"
                    className="absolute -bottom-1.5 -left-1.5 flex size-8 items-center justify-center rounded-xl border border-border bg-card text-primary shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-60"
                >
                    {isUploading ? (
                        <Loader2 className="size-4 animate-spin"/>
                    ) : (
                        <Camera className="size-4"/>
                    )}
                </button>
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />

            <div className="space-y-1.5">
                <p className="text-xs font-black text-foreground">
                    تصویر پروفایل حساب کاربری
                </p>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                    فرمت‌های مجاز JPG، PNG یا WebP با حداکثر حجم ۵ مگابایت.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                        type="button"
                        disabled={isUploading}
                        onClick={() => inputRef.current?.click()}
                        className="rounded-xl border border-border/80 bg-card px-3 py-1.5 text-[11px] font-bold text-foreground transition-colors hover:border-primary/45 disabled:opacity-60"
                    >
                        {isUploading ? 'در حال آپلود...' : 'انتخاب تصویر جدید'}
                    </button>

                    {avatarUrl && (
                        <button
                            type="button"
                            disabled={isUploading}
                            onClick={() => onChange(undefined)}
                            className="inline-flex items-center gap-1 rounded-xl border border-destructive/25 bg-destructive/10 px-3 py-1.5 text-[11px] font-bold text-destructive hover:bg-destructive/15"
                        >
                            <Trash2 className="size-3.5"/>
                            <span>حذف تصویر</span>
                        </button>
                    )}
                </div>

                {error && (
                    <p className="text-[11px] font-bold text-destructive">{error}</p>
                )}
            </div>
        </div>
    );
}