'use client';

import Link from 'next/link';
import {ClipboardList, UserCog} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {ClientProfileForm} from './_components/client-profile-form';

export default function ClientProfilePage() {
    return (
        <div className="space-y-6">
            <header
                className="flex flex-col justify-between gap-4 rounded-3xl border border-border/80 bg-card/90 p-6 text-start shadow-xs sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                        <UserCog className="size-6"/>
                    </div>
                    <div>
                        <h1 className="text-lg font-black text-foreground sm:text-xl">
                            پروفایل و اطلاعات حساب کاربری
                        </h1>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                            مدیریت نام نمایشی و تصویر پروفایل حساب شما در کوچینو
                        </p>
                    </div>
                </div>

                <Button variant="outline" className="h-10 rounded-xl px-4 text-xs font-bold">
                    <Link href="/dashboard/subscriptions" className={"flex items-center gap-1"}>
                        <ClipboardList className="size-4 text-primary"/>
                        <span>پرونده ارزیابی بدنی</span>
                    </Link>
                </Button>
            </header>

            <ClientProfileForm/>
        </div>
    );
}