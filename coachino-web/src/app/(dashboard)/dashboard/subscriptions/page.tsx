'use client';

import {useState} from 'react';
import {AlertCircle, RefreshCw, ShieldCheck, Users,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useMyCoaches} from '@/hooks/coaching';
import type {ClientCoachRelationship} from '@/types/coaching.types';
import {ClientAssessmentModal} from './_components/client-assessment-modal';
import {ClientSubscriptionCard} from './_components/client-subscription-card';

export default function ClientSubscriptionsPage() {
    const {data, isLoading, isError, refetch} = useMyCoaches();
    const [selectedRelationship, setSelectedRelationship] =
        useState<ClientCoachRelationship | null>(null);

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="h-24 animate-pulse rounded-3xl border border-border/60 bg-card/60"/>
                <div className="h-48 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
                <div className="h-48 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
            </div>
        );
    }

    if (isError) {
        return (
            <div
                className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/75 p-8 text-center">
                <div
                    className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                    <AlertCircle className="size-6"/>
                </div>
                <h2 className="mt-4 text-base font-black text-foreground">
                    خطا در دریافت اطلاعات اشتراک‌ها و مربیان
                </h2>
                <p className="mt-1.5 max-w-md text-xs text-muted-foreground">
                    ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.
                </p>
                <Button
                    onClick={() => void refetch()}
                    className="mt-5 h-10 rounded-xl px-5 text-xs font-bold"
                >
                    <RefreshCw className="size-3.5"/>
                    <span>تلاش مجدد</span>
                </Button>
            </div>
        );
    }

    const relationships = data ?? [];
    const activeCount = relationships.filter((r) => r.status === 'ACTIVE').length;

    return (
        <div className="space-y-6">
            <header
                className="flex flex-col justify-between gap-4 rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                        <ShieldCheck className="size-6"/>
                    </div>
                    <div>
                        <h1 className="text-lg font-black text-foreground sm:text-xl">
                            اشتراک‌ها و مربیان من
                        </h1>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            مدیریت دوره‌های مربیگری فعال و تکمیل پرونده ارزیابی بدنی برای مربیان
                        </p>
                    </div>
                </div>

                <div
                    className="inline-flex items-center gap-2 self-start rounded-2xl border border-primary/25 bg-primary/10 px-4 py-2 text-xs font-extrabold text-primary sm:self-auto">
                    <Users className="size-4"/>
                    <span>{activeCount} دوره فعال</span>
                </div>
            </header>

            {relationships.length === 0 ? (
                <div
                    className="flex min-h-[42vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                    <div
                        className="flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                        <Users className="size-7"/>
                    </div>
                    <h3 className="mt-4 text-base font-black text-foreground">
                        هنوز دوره مربیگری برای شما ثبت نشده است
                    </h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-muted-foreground">
                        پس از ثبت شماره موبایل شما توسط مربی در کوچینو، جزئیات دوره و پرونده
                        ارزیابی بدنی‌تان در این صفحه نمایش داده می‌شود.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {relationships.map((rel) => (
                        <ClientSubscriptionCard
                            key={rel.id}
                            relationship={rel}
                            onOpenAssessment={(item) => setSelectedRelationship(item)}
                        />
                    ))}
                </div>
            )}

            <ClientAssessmentModal
                relationship={selectedRelationship}
                onClose={() => setSelectedRelationship(null)}
            />
        </div>
    );
}