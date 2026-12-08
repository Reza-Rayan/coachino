'use client';

import {useEffect, useRef, useState} from 'react';
import {ClipboardList, ImagePlus, Loader2, Trash2, X,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useUpdateMyAssessment} from '@/hooks/coaching';
import {uploadFile} from '@/services/uploads.service';
import type {ClientCoachRelationship} from '@/types/coaching.types';

interface ClientAssessmentModalProps {
    relationship: ClientCoachRelationship | null;
    onClose: () => void;
}

export function ClientAssessmentModal({
                                          relationship,
                                          onClose,
                                      }: ClientAssessmentModalProps) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [age, setAge] = useState('');
    const [gender, setGender] = useState<'MALE' | 'FEMALE' | ''>('');
    const [heightCm, setHeightCm] = useState('');
    const [weightKg, setWeightKg] = useState('');
    const [goal, setGoal] = useState('');
    const [medicalNotes, setMedicalNotes] = useState('');
    const [photoUrls, setPhotoUrls] = useState<string[]>([]);
    const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
    const [photoError, setPhotoError] = useState<string | null>(null);
    const [savedSuccess, setSavedSuccess] = useState(false);

    const {mutateAsync, isPending, isError} = useUpdateMyAssessment();

    useEffect(() => {
        if (!relationship) return;
        const a = relationship.assessment;
        setAge(a?.age ? String(a.age) : '');
        setGender(
            a?.gender === 'MALE' || a?.gender === 'FEMALE' ? a.gender : '',
        );
        setHeightCm(a?.heightCm ? String(a.heightCm) : '');
        setWeightKg(a?.weightKg ? String(a.weightKg) : '');
        setGoal(a?.goal ?? '');
        setMedicalNotes(a?.medicalNotes ?? '');
        setPhotoUrls(Array.isArray(a?.progressPhotoUrls) ? a.progressPhotoUrls : []);
        setPhotoError(null);
        setSavedSuccess(false);
    }, [relationship]);

    if (!relationship) return null;

    const coachName = relationship.coach.fullName?.trim() || 'مربی کوچینو';

    const handleUploadPhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        if (files.length === 0) return;

        setPhotoError(null);
        setIsUploadingPhoto(true);

        try {
            const uploadedUrls: string[] = [];
            for (const file of files) {
                if (!file.type.startsWith('image/')) {
                    setPhotoError('فقط فایل تصویری مجاز است.');
                    continue;
                }
                if (file.size > 5 * 1024 * 1024) {
                    setPhotoError('حداکثر حجم هر تصویر ۵ مگابایت است.');
                    continue;
                }
                const res = await uploadFile(file, 'progress');
                uploadedUrls.push(res.url);
            }

            if (uploadedUrls.length > 0) {
                setPhotoUrls((prev) => [...prev, ...uploadedUrls]);
            }
        } catch {
            setPhotoError('آپلود تصویر با خطا مواجه شد.');
        } finally {
            setIsUploadingPhoto(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleRemovePhoto = (indexToRemove: number) => {
        setPhotoUrls((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const targetRelationshipId =
            relationship.relationshipId ?? relationship.id;

        await mutateAsync({
            relationshipId: targetRelationshipId!,
            payload: {
                age: age.trim() ? Number(age) : undefined,
                gender: gender || undefined,
                heightCm: heightCm.trim() ? Number(heightCm) : undefined,
                weightKg: weightKg.trim() ? Number(weightKg) : undefined,
                goal: goal.trim() || undefined,
                medicalNotes: medicalNotes.trim() || undefined,
                progressPhotoUrls: photoUrls,
            },
        });

        setSavedSuccess(true);
        setTimeout(() => {
            setSavedSuccess(false);
            onClose();
        }, 900);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <div
                className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-border/80 bg-card text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                            <ClipboardList className="size-5"/>
                        </div>
                        <div>
                            <h2 className="text-sm font-black text-foreground sm:text-base">
                                پرونده ارزیابی بدنی و سوابق
                            </h2>
                            <p className="text-[11px] font-semibold text-muted-foreground">
                                مخصوص مربی: {coachName}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="rounded-xl p-2 text-muted-foreground hover:bg-muted"
                    >
                        <X className="size-4"/>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto p-6">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                سن (سال)
                            </label>
                            <input
                                type="number"
                                min="10"
                                max="100"
                                dir="ltr"
                                placeholder="مثلاً 28"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                جنسیت
                            </label>
                            <select
                                value={gender}
                                onChange={(e) =>
                                    setGender(e.target.value as 'MALE' | 'FEMALE' | '')
                                }
                                className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                            >
                                <option value="">انتخاب کنید</option>
                                <option value="MALE">آقا</option>
                                <option value="FEMALE">خانم</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                قد (سانتی‌متر)
                            </label>
                            <input
                                type="number"
                                step="0.5"
                                min="100"
                                max="240"
                                dir="ltr"
                                placeholder="مثلاً 178"
                                value={heightCm}
                                onChange={(e) => setHeightCm(e.target.value)}
                                className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-bold text-foreground">
                                وزن فعلی (کیلوگرم)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                min="25"
                                max="300"
                                dir="ltr"
                                placeholder="مثلاً 82.5"
                                value={weightKg}
                                onChange={(e) => setWeightKg(e.target.value)}
                                className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            هدف ورزشی و تناسب اندام
                        </label>
                        <input
                            type="text"
                            placeholder="مثلاً: کاهش چربی شکم و پهلو همراه با حفظ توده عضلانی"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            سوابق آسیب‌دیدگی، بیماری یا محدودیت‌های حرکتی/غذایی
                        </label>
                        <textarea
                            rows={3}
                            placeholder="مثلاً: درد خفیف در زانوی راست هنگام اسکات سنگین، حساسیت به لاکتوز..."
                            value={medicalNotes}
                            onChange={(e) => setMedicalNotes(e.target.value)}
                            className="w-full resize-none rounded-2xl border border-border/80 bg-background/70 p-3 text-xs leading-relaxed text-foreground outline-none focus:border-primary"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-foreground">
                                تصاویر وضعیت بدنی فعلی (اختیاری)
                            </label>
                            <button
                                type="button"
                                disabled={isUploadingPhoto}
                                onClick={() => fileInputRef.current?.click()}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-primary/12 px-3 py-1.5 text-[11px] font-extrabold text-primary hover:bg-primary/20 disabled:opacity-60"
                            >
                                {isUploadingPhoto ? (
                                    <Loader2 className="size-3.5 animate-spin"/>
                                ) : (
                                    <ImagePlus className="size-3.5"/>
                                )}
                                <span>افزودن تصویر</span>
                            </button>
                        </div>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleUploadPhotos}
                            className="hidden"
                        />

                        {photoUrls.length > 0 ? (
                            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                                {photoUrls.map((url, idx) => (
                                    <div
                                        key={`${url}-${idx}`}
                                        className="group relative aspect-square overflow-hidden rounded-2xl border border-border/80 bg-background"
                                    >
                                        <img
                                            src={url}
                                            alt={`تصویر بدنی ${idx + 1}`}
                                            className="size-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => handleRemovePhoto(idx)}
                                            aria-label="حذف تصویر"
                                            className="absolute top-1.5 left-1.5 rounded-lg bg-black/75 p-1.5 text-white opacity-90 transition-opacity hover:bg-destructive"
                                        >
                                            <Trash2 className="size-3.5"/>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="rounded-2xl border border-dashed border-border/75 bg-background/50 px-4 py-3 text-[11px] text-muted-foreground">
                                می‌توانید تصاویر از زوایای مختلف بدن آپلود کنید تا مربی دقیق‌تر
                                برنامه بنویسد.
                            </p>
                        )}

                        {photoError && (
                            <p className="text-[11px] font-bold text-destructive">
                                {photoError}
                            </p>
                        )}
                    </div>

                    {isError && (
                        <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-bold text-destructive">
                            ذخیره اطلاعات با خطا مواجه شد. لطفاً دوباره تلاش کنید.
                        </p>
                    )}

                    {savedSuccess && (
                        <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/12 px-3 py-2 text-xs font-bold text-emerald-500">
                            پرونده ارزیابی بدنی شما با موفقیت به‌روزرسانی شد!
                        </p>
                    )}

                    <div className="flex items-center justify-end gap-2 border-t border-border/70 pt-4">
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
                            disabled={isPending || isUploadingPhoto}
                            className="h-10 rounded-xl px-5 text-xs font-black"
                        >
                            {isPending && <Loader2 className="size-4 animate-spin"/>}
                            <span>ذخیره پرونده ارزیابی</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}