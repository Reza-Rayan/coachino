'use client';

import {useState} from 'react';
import Link from 'next/link';
import {ArrowUpLeft, Check, Copy, Sparkles, UserCog,} from 'lucide-react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import type {CoachProfile} from '@/types/user.types';

interface CoachProfileHeaderProps {
    coachProfile?: CoachProfile | null;
}

export function CoachProfileHeader({coachProfile}: CoachProfileHeaderProps) {
    const [copied, setCopied] = useState(false);
    const slug = coachProfile?.slug;

    const handleCopyLink = async () => {
        if (!slug) return;
        const url = `${window.location.origin}/coaches/${slug}`;
        await navigator.clipboard.writeText(url);
        setCopied(true);
        toast.success('لینک اختصاصی پروفایل کپی شد.');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section
            className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-gradient-to-bl from-card/95 via-card/85 to-primary/[0.07] p-6 shadow-xl shadow-black/10 sm:p-8">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -end-24 size-72 rounded-full bg-primary/15 blur-3xl"
            />

            <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-2xl text-start">
                    <div className="flex flex-wrap items-center gap-2">
            <span
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/12 px-3 py-1 text-[11px] font-bold text-primary">
              <UserCog className="size-3.5"/>
              پروفایل و ویترین مربی
            </span>

                        {slug ? (
                            <span
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-1 text-[11px] font-bold text-emerald-400">
                <Sparkles className="size-3.5"/>
                ویترین عمومی فعال است
              </span>
                        ) : (
                            <span
                                className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/12 px-2.5 py-1 text-[11px] font-bold text-amber-400">
                نیازمند تنظیم شناسه (Slug)
              </span>
                        )}
                    </div>

                    <h2 className="mt-3 text-xl font-black tracking-tight text-foreground sm:text-2xl">
                        مدیریت هویت بصری، حساب بانکی و تعرفه‌های مربیگری
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        تصویر پروفایل، بیوگرافی، شماره کارت بانکی و بسته‌های قیمت‌گذاری خود
                        را تنظیم کنید تا ورزشکاران بتوانند برای شما سفارش ثبت کنند.
                    </p>
                </div>

                {slug && (
                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => void handleCopyLink()}
                            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-border/80 bg-background/80 px-4 text-xs font-bold text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                        >
                            {copied ? (
                                <Check className="size-4 text-primary"/>
                            ) : (
                                <Copy className="size-4"/>
                            )}
                            <span>کپی لینک پروفایل</span>
                        </button>

                        <Button
                            size="lg"
                            className="h-11 rounded-2xl px-5 text-xs font-bold shadow-lg shadow-primary/20"
                            render={<Link href={`/coaches/${slug}`} target="_blank"/>}
                        >
                            <span>مشاهده صفحه عمومی</span>
                            <ArrowUpLeft className="size-4"/>
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}