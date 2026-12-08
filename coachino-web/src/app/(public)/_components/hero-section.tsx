'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowLeft,
    Bot,
    CheckCircle2,
    Dumbbell,
    Flame,
    ShieldCheck,
    Sparkles,
    Star,
    Trophy,
    Users,
    Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const SPECIALTY_CHIPS = [
    { label: 'بدنسازی و افزایش حجم', href: '/#coaches' },
    { label: 'کاهش وزن و چربی‌سوزی', href: '/#coaches' },
    { label: 'رژیم تغذیه اختصاصی', href: '/#coaches' },
    { label: 'فیتنس و آمادگی جسمانی', href: '/#coaches' },
];

const HERO_METRICS = [
    {
        icon: Users,
        value: '+۱۵۰ مربی',
        label: 'متخصص و تایید شده',
    },
    {
        icon: Dumbbell,
        value: '+۴,۲۰۰ برنامه',
        label: 'تمرینی و غذایی فعال',
    },
    {
        icon: Star,
        value: '۴.۹ از ۵',
        label: 'میانگین رضایت ورزشکاران',
    },
    {
        icon: Bot,
        value: '۲۴ ساعته',
        label: 'پشتیبانی هوشمند AI',
    },
];

const LIVE_HIGHLIGHTS = [
    'همین امروز اولین قدم رو برای تغییر فرم بدنت بردار',
    'برنامه‌های تمرینی ۱۰۰٪ متناسب با تیپ بدنی و هدف شما',
    'همراهی مستقیم مربی + تحلیل هوشمند روند پیشرفت هفتگی',
];

interface CoachAvatarProps {
    src: string;
    alt: string;
    fallbackText: string;
}

function CoachAvatar({ src, alt, fallbackText }: CoachAvatarProps) {
    const [hasError, setHasError] = useState(false);

    if (hasError) {
        return (
            <div className="coachino-gradient flex h-full w-full items-center justify-center text-sm font-black text-primary-foreground">
                {fallbackText}
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
        />
    );
}

export function HeroSection() {
    const [highlightIndex, setHighlightIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setHighlightIndex((prev) => (prev + 1) % LIVE_HIGHLIGHTS.length);
        }, 3800);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative -mt-24 overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
            >
                <img
                    src="/images/hero-gym-bg.jpeg"
                    alt=""
                    className="h-full w-full scale-105 object-cover object-center opacity-20 grayscale transition-opacity duration-500 dark:opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/45 to-background" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,var(--background)_95%)]" />
            </div>

            <motion.div
                animate={{
                    scale: [1, 1.08, 1],
                    opacity: [0.6, 0.9, 0.6],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                className="pointer-events-none absolute -top-24 start-1/2 z-0 h-[32rem] w-[56rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px] dark:bg-primary/20"
            />
            <div className="pointer-events-none absolute top-1/3 start-8 z-0 h-60 w-60 rounded-full bg-emerald-400/10 blur-[100px]" />
            <div className="pointer-events-none absolute top-1/4 end-8 z-0 h-60 w-60 rounded-full bg-teal-400/10 blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
                <div className="absolute top-4 start-0 hidden xl:flex xl:flex-col xl:gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{
                            opacity: 1,
                            x: 0,
                            y: [0, -9, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.6, delay: 0.2 },
                            x: { duration: 0.6, delay: 0.2 },
                            y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                        }}
                        whileHover={{ scale: 1.04, rotate: 0 }}
                        className="w-64 -rotate-3 cursor-default rounded-3xl border border-border/80 bg-card/90 p-3.5 shadow-2xl shadow-black/[0.07] backdrop-blur-xl dark:shadow-black/40"
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-primary/30 bg-muted">
                                <CoachAvatar
                                    src="/images/coaches/coach-1.jpeg"
                                    alt="امیرحسین کاظمی"
                                    fallbackText="اک"
                                />
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-1">
                                    <p className="truncate text-xs font-bold text-foreground">
                                        امیرحسین کاظمی
                                    </p>
                                    <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                                </div>
                                <p className="mt-0.5 text-[11px] text-muted-foreground">
                                    مربی بدنسازی و فیتنس
                                </p>
                                <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-amber-500">
                                    <Star className="size-3 fill-amber-500" />
                                    <span>۴.۹</span>
                                    <span className="text-muted-foreground">(۱۲۴ شاگرد)</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{
                            opacity: 1,
                            x: 0,
                            y: [0, 7, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.6, delay: 0.4 },
                            x: { duration: 0.6, delay: 0.4 },
                            y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                        }}
                        className="ms-8 flex w-56 rotate-2 items-center gap-2.5 rounded-2xl border border-primary/25 bg-card/90 px-3.5 py-2.5 shadow-xl shadow-black/[0.05] backdrop-blur-xl dark:shadow-black/35"
                    >
                        <div className="coachino-gradient flex size-8 shrink-0 items-center justify-center rounded-xl text-primary-foreground">
                            <Trophy className="size-4" />
                        </div>
                        <div>
                            <p className="text-[11px] font-bold text-foreground">+۳.۸ کیلو عضله خالص</p>
                            <p className="text-[10px] text-muted-foreground">میانگین پیشرفت در ۱۲ هفته</p>
                        </div>
                    </motion.div>
                </div>

                <div className="absolute top-8 end-0 hidden xl:flex xl:flex-col xl:gap-4">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{
                            opacity: 1,
                            x: 0,
                            y: [0, -10, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.6, delay: 0.3 },
                            x: { duration: 0.6, delay: 0.3 },
                            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                        }}
                        whileHover={{ scale: 1.04, rotate: 0 }}
                        className="w-64 rotate-3 cursor-default rounded-3xl border border-border/80 bg-card/90 p-3.5 shadow-2xl shadow-black/[0.07] backdrop-blur-xl dark:shadow-black/40"
                    >
                        <div className="flex items-center gap-3">
                            <div className="relative size-12 shrink-0 overflow-hidden rounded-2xl border border-primary/30 bg-muted">
                                <CoachAvatar
                                    src="/images/coaches/coach-2.jpeg"
                                    alt="سارا محمدی"
                                    fallbackText="سم"
                                />
                            </div>
                            <div className="min-w-0">
                                <div className="flex items-center gap-1">
                                    <p className="truncate text-xs font-bold text-foreground">
                                        سارا محمدی
                                    </p>
                                    <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                                </div>
                                <p className="mt-0.5 text-[11px] text-muted-foreground">
                                    متخصص تغذیه و کاهش وزن
                                </p>
                                <div className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-amber-500">
                                    <Star className="size-3 fill-amber-500" />
                                    <span>۵.۰</span>
                                    <span className="text-muted-foreground">(۹۸ شاگرد)</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                            opacity: 1,
                            x: 0,
                            y: [0, 8, 0],
                        }}
                        transition={{
                            opacity: { duration: 0.6, delay: 0.5 },
                            x: { duration: 0.6, delay: 0.5 },
                            y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
                        }}
                        className="me-8 flex w-56 -rotate-2 items-center gap-2.5 rounded-2xl border border-primary/25 bg-card/90 px-3.5 py-2.5 shadow-xl shadow-black/[0.05] backdrop-blur-xl dark:shadow-black/35"
                    >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                            <Bot className="size-4" />
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <p className="text-[11px] font-bold text-foreground">تنظیم هوشمند AI</p>
                                <Badge variant="default" className="px-1.5 py-0 text-[9px]">
                                    جدید
                                </Badge>
                            </div>
                            <p className="text-[10px] text-muted-foreground">محاسبه دقیق کالری و ماکرو</p>
                        </div>
                    </motion.div>
                </div>

                <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card/85 px-4 py-1.5 text-xs font-semibold text-foreground shadow-xs backdrop-blur-md"
                    >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
                        <span>پلتفرم هوشمند مربیگری و طراحی برنامه ورزشی</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.08 }}
                        className="text-3xl leading-[1.3] font-black tracking-tight text-foreground sm:text-5xl sm:leading-[1.22]"
                    >
                        مربی حرفه‌ای خودت رو انتخاب کن و{' '}
                        <span className="relative inline-block">
              <span className="bg-gradient-to-l from-primary via-emerald-500 to-teal-400 bg-clip-text text-transparent">
                بهترین فرم بدنت
              </span>
              <motion.svg
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.45, ease: 'easeOut' }}
                  aria-hidden="true"
                  viewBox="0 0 280 12"
                  fill="none"
                  className="absolute -bottom-1.5 inset-x-0 w-full text-primary/50"
              >
                <motion.path
                    d="M2 9.5C68 3.5 212 2.5 278 9.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                />
              </motion.svg>
            </span>{' '}
                        رو بساز
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.16 }}
                        className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-8"
                    >
                        در <strong className="font-bold text-foreground">کوچینو</strong> سوابق و
                        پلن‌های برترین مربیان بدنسازی و تغذیه رو مقایسه کن، برنامه تمرینی و رژیم
                        اختصاصی خودت رو تحویل بگیر و پیشرفتت رو قدم‌به‌قدم دنبال کن.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.24 }}
                        className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
                    >
                        <Button
                            size="lg"
                            className="group h-12 w-full rounded-2xl px-7 text-sm font-bold shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
                            render={<Link href="/#coaches" />}
                        >
                            مشاهده مربیان و دریافت برنامه
                            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                        </Button>

                        <Button
                            variant="outline"
                            size="lg"
                            className="h-12 w-full rounded-2xl border-border/85 bg-card/80 px-6 text-sm font-semibold backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 sm:w-auto"
                            render={<Link href="/login?role=coach" />}
                        >
                            <Sparkles className="size-4 text-primary" />
                            عضویت به عنوان مربی
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.32 }}
                        className="mt-6 flex h-9 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-primary/6 px-4 backdrop-blur-xs"
                    >
                        <Zap className="me-2 size-3.5 shrink-0 text-primary" />
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={highlightIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="text-xs font-semibold text-foreground/90"
                            >
                                {LIVE_HIGHLIGHTS[highlightIndex]}
                            </motion.p>
                        </AnimatePresence>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.38 }}
                        className="mt-6 flex flex-wrap items-center justify-center gap-2"
                    >
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <Flame className="size-3.5 text-orange-500" />
              تخصص‌ها:
            </span>
                        {SPECIALTY_CHIPS.map((chip) => (
                            <Link
                                key={chip.label}
                                href={chip.href}
                                className="rounded-xl border border-border/75 bg-card/75 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                            >
                                {chip.label}
                            </Link>
                        ))}
                    </motion.div>

                    <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="size-4 text-primary" />
                        <span>احراز هویت و بررسی مدارک تخصصی تمامی مربیان قبل از فعالیت</span>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.44 }}
                    className="mx-auto mt-14 max-w-4xl rounded-3xl border border-border/75 bg-card/80 p-4 shadow-xl shadow-black/[0.04] backdrop-blur-xl sm:p-6 dark:shadow-black/35"
                >
                    <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                        {HERO_METRICS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-3.5 sm:text-start"
                                >
                                    <div className="mb-2 flex size-11 shrink-0 items-center justify-center rounded-2xtext-secondary/12 text-secondary sm:mb-0 border border-secondary/12 rounded-full">
                                        <Icon className="size-5" />
                                    </div>
                                    <div>
                                        <p className="text-base font-black text-foreground sm:text-lg">
                                            {item.value}
                                        </p>
                                        <p className="text-xs text-muted-foreground">{item.label}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}