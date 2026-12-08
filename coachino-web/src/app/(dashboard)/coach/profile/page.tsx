'use client';

import {AlertCircle, RefreshCw} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {useMe} from '@/hooks/users/use-me';
import {useAuthStore} from '@/stores/auth.store';
import type {User} from '@/types/user.types';
import {CoachIdentityCard} from './_components/coach-identity-card';
import {CoachPricingPlansCard} from './_components/coach-pricing-plans-card';
import {CoachProfileDetailsForm} from './_components/coach-profile-details-form';
import {CoachProfileHeader} from './_components/coach-profile-header';

function extractUser(raw: unknown): User | undefined {
    if (!raw || typeof raw !== 'object') return undefined;
    if ('data' in raw && raw.data && typeof raw.data === 'object') {
        return raw.data as User;
    }
    return raw as User;
}

export default function CoachProfilePage() {
    const storeUser = useAuthStore((s) => s.user);
    const {data: rawMe, isLoading, isError, refetch} = useMe();

    const me = extractUser(rawMe) ?? storeUser ?? undefined;

    if (isLoading && !me) {
        return (
            <div className="space-y-6">
                <div className="h-44 animate-pulse rounded-[2rem] border border-border/60 bg-card/60"/>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    <div className="space-y-6 lg:col-span-7">
                        <div className="h-52 animate-pulse rounded-3xl border border-border/60 bg-card/60"/>
                        <div className="h-96 animate-pulse rounded-3xl border border-border/60 bg-card/60"/>
                    </div>
                    <div
                        className="h-[34rem] animate-pulse rounded-3xl border border-border/60 bg-card/60 lg:col-span-5"/>
                </div>
            </div>
        );
    }

    if (isError && !me) {
        return (
            <div
                className="flex min-h-[50vh] flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-card/75 p-8 text-center">
                <div
                    className="flex size-12 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                    <AlertCircle className="size-6"/>
                </div>
                <h2 className="mt-4 text-base font-black text-foreground">
                    خطا در دریافت اطلاعات پروفایل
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

    return (
        <div className="space-y-6">
            <CoachProfileHeader coachProfile={me?.coachProfile}/>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                    <CoachIdentityCard user={me}/>
                    <CoachProfileDetailsForm coachProfile={me?.coachProfile}/>
                </div>

                <div className="lg:col-span-5">
                    <CoachPricingPlansCard coachProfile={me?.coachProfile}/>
                </div>
            </section>
        </div>
    );
}