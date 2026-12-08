'use client';

import { useState } from 'react';
import {
    Calendar,
    Dumbbell,
    Edit3,
    Layers,
    Loader2,
    Plus,
    Trash2,
    Utensils,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useUpsertCoachProfile } from '@/hooks/users/use-upsert-coach-profile';
import { useAuthStore } from '@/stores/auth.store';
import type { CoachProfile, PricingPlan } from '@/types/user.types';
import { CoachPricingPlanModal } from './coach-pricing-plan-modal';

interface CoachPricingPlansCardProps {
    coachProfile?: CoachProfile | null;
}

function formatToman(priceToman: number): string {
    if (!priceToman || priceToman <= 0) return 'رایگان';
    return `${new Intl.NumberFormat('fa-IR').format(priceToman)} تومان`;
}

export function CoachPricingPlansCard({
                                          coachProfile,
                                      }: CoachPricingPlansCardProps) {
    const storeUser = useAuthStore((s) => s.user);
    const setUser = useAuthStore((s) => s.setUser);
    const upsertProfile = useUpsertCoachProfile();

    const [modalOpen, setModalOpen] = useState(false);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);

    const currentProfile = coachProfile ?? storeUser?.coachProfile;
    const plans = currentProfile?.pricingPlans ?? [];

    const syncPlansToBackend = (nextPlans: PricingPlan[], successMsg: string) => {
        if (!currentProfile?.slug) {
            toast.error('ابتدا در فرم کنار، شناسه یکتا (Slug) پروفایل را ذخیره کنید.');
            return;
        }

        upsertProfile.mutate(
            {
                slug: currentProfile.slug,
                bio: currentProfile.bio ?? undefined,
                brandLogoUrl: currentProfile.brandLogoUrl ?? undefined,
                cardNumber: currentProfile.cardNumber ?? undefined,
                cardOwnerName: currentProfile.cardOwnerName ?? undefined,
                pricingPlans: nextPlans,
            },
            {
                onSuccess: (updatedUser) => {
                    setUser(updatedUser);
                    toast.success(successMsg);
                },
                onError: () => {
                    toast.error('خطا در به‌روزرسانی تعرفه‌ها.');
                },
            },
        );
    };

    const handleOpenCreate = () => {
        if (!currentProfile?.slug) {
            toast.error('ابتدا شناسه یکتا (Slug) پروفایل مربی را ثبت و ذخیره کنید.');
            return;
        }
        setEditingIndex(null);
        setModalOpen(true);
    };

    const handleOpenEdit = (index: number) => {
        setEditingIndex(index);
        setModalOpen(true);
    };

    const handleSavePlan = (savedPlan: PricingPlan) => {
        const nextPlans =
            editingIndex !== null
                ? plans.map((item, idx) => (idx === editingIndex ? savedPlan : item))
                : [...plans, savedPlan];

        syncPlansToBackend(
            nextPlans,
            editingIndex !== null
                ? 'تغییرات تعرفه با موفقیت ذخیره شد.'
                : 'تعرفه جدید به پروفایل اضافه شد.',
        );
    };

    const handleDelete = (index: number) => {
        const nextPlans = plans.filter((_, idx) => idx !== index);
        syncPlansToBackend(nextPlans, 'تعرفه از پروفایل حذف شد.');
    };

    return (
        <div className="rounded-3xl border border-border/75 bg-card/80 p-6 text-start">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
                <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-secondary/14 text-secondary">
            <Layers className="size-4.5" />
          </span>
                    <div>
                        <h3 className="text-base font-black text-foreground">
                            تعرفه‌ها و بسته‌های مربیگری
                        </h3>
                        <p className="text-[11px] text-muted-foreground">
                            پلن‌های قابل سفارش در صفحه عمومی شما
                        </p>
                    </div>
                </div>

                <Button
                    type="button"
                    disabled={upsertProfile.isPending}
                    onClick={handleOpenCreate}
                    className="h-10 rounded-xl px-4 text-xs font-bold shadow-md shadow-primary/15"
                >
                    {upsertProfile.isPending ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <Plus className="size-4" />
                    )}
                    <span>تعرفه جدید</span>
                </Button>
            </div>

            {plans.length === 0 ? (
                <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-background/40 px-4 py-12 text-center">
                    <Layers className="size-8 text-muted-foreground/60" />
                    <p className="mt-3 text-xs font-bold text-foreground">
                        هنوز تعرفه‌ای برای شاگردان ثبت نکرده‌اید
                    </p>
                    <p className="mt-1 max-w-xs text-[11px] text-muted-foreground">
                        با افزودن بسته‌های تمرینی یا تغذیه، ورزشکاران می‌توانند مستقیماً از
                        پروفایل شما سفارش ثبت کنند.
                    </p>
                    <Button
                        type="button"
                        onClick={handleOpenCreate}
                        className="mt-4 h-9 rounded-xl px-4 text-xs font-bold"
                    >
                        <Plus className="size-3.5" />
                        <span>افزودن اولین تعرفه</span>
                    </Button>
                </div>
            ) : (
                <div className="mt-5 space-y-3.5">
                    {plans.map((plan, index) => (
                        <div
                            key={plan.id ?? `plan-${index}`}
                            className="rounded-2xl border border-border/80 bg-background/70 p-4 transition-all hover:border-primary/40"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h4 className="text-sm font-black text-foreground">
                                            {plan.title}
                                        </h4>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-0.5 text-[10px] font-bold text-primary">
                      <Calendar className="size-3" />
                                            {new Intl.NumberFormat('fa-IR').format(plan.durationDays)}{' '}
                                            روزه
                    </span>
                                    </div>

                                    <p className="mt-1.5 text-sm font-black text-secondary">
                                        {formatToman(plan.priceToman)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => handleOpenEdit(index)}
                                        title="ویرایش"
                                        className="flex size-8 items-center justify-center rounded-lg border border-border/75 bg-card text-muted-foreground transition-colors hover:border-primary/45 hover:text-primary"
                                    >
                                        <Edit3 className="size-3.5" />
                                    </button>

                                    <button
                                        type="button"
                                        disabled={upsertProfile.isPending}
                                        onClick={() => handleDelete(index)}
                                        title="حذف"
                                        className="flex size-8 items-center justify-center rounded-lg border border-border/75 bg-card text-muted-foreground transition-colors hover:border-destructive/45 hover:text-destructive"
                                    >
                                        <Trash2 className="size-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/55 pt-3">
                                {plan.includesWorkout && (
                                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary/12 px-2.5 py-1 text-[11px] font-bold text-primary">
                    <Dumbbell className="size-3.5" />
                    برنامه تمرینی
                  </span>
                                )}
                                {plan.includesDiet && (
                                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-secondary/12 px-2.5 py-1 text-[11px] font-bold text-secondary">
                    <Utensils className="size-3.5" />
                    برنامه غذایی
                  </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <CoachPricingPlanModal
                open={modalOpen}
                editingPlan={editingIndex !== null ? plans[editingIndex] : null}
                onClose={() => setModalOpen(false)}
                onSave={handleSavePlan}
            />
        </div>
    );
}