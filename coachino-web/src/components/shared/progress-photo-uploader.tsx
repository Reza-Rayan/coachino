'use client';

import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import {uploadFile} from "@/services/uploads.service";

interface ProgressPhotoUploaderProps {
    value?: string;
    onChange: (url: string | undefined) => void;
}

export function ProgressPhotoUploader({
                                          value,
                                          onChange,
                                      }: ProgressPhotoUploaderProps) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setUploadError('فقط فایل تصویری مجاز است.');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setUploadError('حداکثر حجم تصویر ۵ مگابایت است.');
            return;
        }

        setUploadError(null);
        setIsUploading(true);

        try {
            const uploaded = await uploadFile(file, 'progress');
            onChange(uploaded.url);
        } catch {
            setUploadError('آپلود تصویر با خطا مواجه شد.');
        } finally {
            setIsUploading(false);
            if (inputRef.current) {
                inputRef.current.value = '';
            }
        }
    };

    return (
        <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground">
                تصویر پیشرفت امروز (اختیاری)
            </label>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />

            {value ? (
                <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-background/60 p-2.5">
                    <div className="flex items-center gap-3">
                        <img
                            src={value}
                            alt="پیش‌نمایش تصویر پیشرفت"
                            className="size-16 rounded-xl border border-border/70 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-bold text-foreground">
                                تصویر پیشرفت با موفقیت آپلود شد
                            </p>
                            <a
                                href={value}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[11px] font-semibold text-primary hover:underline"
                            >
                                مشاهده تصویر کامل
                            </a>
                        </div>
                        <button
                            type="button"
                            onClick={() => onChange(undefined)}
                            aria-label="حذف تصویر"
                            className="rounded-xl p-2 text-destructive hover:bg-destructive/12"
                        >
                            <Trash2 className="size-4" />
                        </button>
                    </div>
                </div>
            ) : (
                <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => inputRef.current?.click()}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-border/80 bg-background/60 px-4 py-3 text-xs font-bold text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground disabled:opacity-60"
                >
                    {isUploading ? (
                        <>
                            <Loader2 className="size-4 animate-spin text-primary" />
                            <span>در حال آپلود تصویر...</span>
                        </>
                    ) : (
                        <>
                            <ImagePlus className="size-4 text-primary" />
                            <span>انتخاب و آپلود عکس پیشرفت (حداکثر ۵ مگابایت)</span>
                        </>
                    )}
                </button>
            )}

            {uploadError && (
                <p className="text-[11px] font-bold text-destructive">{uploadError}</p>
            )}
        </div>
    );
}