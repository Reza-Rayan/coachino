'use client';

import {Activity, HeartPulse, ImageIcon, Loader2, Phone, Ruler, Scale, Target, User, X,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useCoachClientDetails} from '@/hooks/coaching';
import type {CoachClientRelationship} from '@/types/coaching.types';

interface ClientDetailsModalProps {
    relationship: CoachClientRelationship | null;
    onClose: () => void;
}

function calculateBmi(weightKg?: number | null, heightCm?: number | null) {
    if (!weightKg || !heightCm || heightCm <= 0) return null;
    const heightMeters = heightCm / 100;
    const bmi = weightKg / (heightMeters * heightMeters);
    return bmi.toFixed(1);
}

export function ClientDetailsModal({
                                       relationship,
                                       onClose,
                                   }: ClientDetailsModalProps) {
    const {data: detailedData, isLoading} = useCoachClientDetails(
        relationship?.id ?? null,
    );

    if (!relationship) return null;

    const activeRelationship = detailedData ?? relationship;
    const {client, assessment, coachNote} = activeRelationship;
    const displayName = client.fullName?.trim() || 'ورزشکار بدون نام';
    const bmi = calculateBmi(assessment?.weightKg, assessment?.heightCm);
    const genderLabel =
        assessment?.gender === 'MALE'
            ? 'آقا'
            : assessment?.gender === 'FEMALE'
                ? 'خانم'
                : '—';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <div
                className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/65 pb-4">
                    <div className="flex items-center gap-3">
                        {client.avatarUrl ? (
                            <img
                                src={client.avatarUrl}
                                alt={displayName}
                                className="size-12 rounded-2xl border border-border/80 object-cover"
                            />
                        ) : (
                            <div
                                className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-sm font-black text-primary">
                                {displayName.slice(0, 2)}
                            </div>
                        )}

                        <div>
                            <h3 className="text-base font-black text-foreground">
                                {displayName}
                            </h3>
                            <p
                                dir="ltr"
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"
                            >
                                <Phone className="size-3 text-primary"/>
                                <span>{client.phone}</span>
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

                {isLoading ? (
                    <div className="flex flex-col items-center justify-center gap-2 py-14">
                        <Loader2 className="size-6 animate-spin text-primary"/>
                        <span className="text-xs font-bold text-muted-foreground">
              در حال دریافت پرونده ارزیابی بدنی...
            </span>
                    </div>
                ) : (
                    <div className="mt-5 space-y-5">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <User className="size-3 text-primary"/>
                  <span>جنسیت</span>
                </span>
                                <p className="mt-1 text-xs font-black text-foreground">
                                    {genderLabel}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Activity className="size-3 text-primary"/>
                  <span>سن</span>
                </span>
                                <p className="mt-1 text-xs font-black text-foreground">
                                    {assessment?.age ? `${assessment.age} سال` : '—'}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Ruler className="size-3 text-secondary"/>
                  <span>قد</span>
                </span>
                                <p className="mt-1 text-xs font-black text-foreground">
                                    {assessment?.heightCm ? `${assessment.heightCm} cm` : '—'}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-border/70 bg-background/70 p-3">
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Scale className="size-3 text-secondary"/>
                  <span>وزن</span>
                </span>
                                <p className="mt-1 text-xs font-black text-foreground">
                                    {assessment?.weightKg ? `${assessment.weightKg} kg` : '—'}
                                </p>
                            </div>

                            <div
                                className="col-span-2 rounded-2xl border border-primary/25 bg-primary/8 p-3 sm:col-span-1">
                <span className="text-[11px] font-bold text-primary">
                  شاخص BMI
                </span>
                                <p className="mt-1 text-xs font-black text-foreground">
                                    {bmi ?? '—'}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                            <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                                <div className="flex items-center gap-2 text-xs font-black text-foreground">
                                    <Target className="size-4 text-primary"/>
                                    <span>هدف ورزشی شاگرد</span>
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                    {assessment?.goal?.trim() ||
                                        'هنوز هدفی توسط شاگرد ثبت نشده است.'}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                                <div className="flex items-center gap-2 text-xs font-black text-foreground">
                                    <HeartPulse className="size-4 text-destructive"/>
                                    <span>سوابق پزشکی و آسیب‌دیدگی‌ها</span>
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                    {assessment?.medicalNotes?.trim() ||
                                        'مورد پزشکی یا آسیب‌دیدگی ثبت نشده است.'}
                                </p>
                            </div>
                        </div>

                        {coachNote && (
                            <div className="rounded-2xl border border-border/70 bg-muted/40 p-4">
                <span className="text-xs font-black text-foreground">
                  یادداشت اختصاصی شما برای این شاگرد:
                </span>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                    {coachNote}
                                </p>
                            </div>
                        )}

                        <div className="space-y-2.5">
                            <div className="flex items-center gap-2 text-xs font-black text-foreground">
                                <ImageIcon className="size-4 text-secondary"/>
                                <span>تصاویر وضعیت بدنی و پیشرفت</span>
                            </div>

                            {assessment?.progressPhotoUrls &&
                            assessment.progressPhotoUrls.length > 0 ? (
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {assessment.progressPhotoUrls.map((url, idx) => (
                                        <a
                                            key={`${url}-${idx}`}
                                            href={url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-border/80 bg-muted"
                                        >
                                            <img
                                                src={url}
                                                alt={`تصویر پیشرفت ${idx + 1}`}
                                                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <div
                                    className="rounded-2xl border border-dashed border-border/80 bg-background/50 p-6 text-center text-xs text-muted-foreground">
                                    هنوز تصویر پیشرفتی توسط ورزشکار آپلود نشده است.
                                </div>
                            )}
                        </div>
                    </div>
                )}

                <div className="mt-6 flex justify-end border-t border-border/65 pt-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="h-10 rounded-xl px-5 text-xs font-bold"
                    >
                        بستن پرونده
                    </Button>
                </div>
            </div>
        </div>
    );
}