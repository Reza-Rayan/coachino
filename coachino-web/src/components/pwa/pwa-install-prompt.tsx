'use client';

import {useEffect, useState} from 'react';
import {Download, Share, Smartphone, X} from 'lucide-react';
import {Button} from '@/components/ui/button';

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_STORAGE_KEY = 'coachino-pwa-dismissed-at';
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function PwaInstallPrompt() {
    const [deferredPrompt, setDeferredPrompt] =
        useState<BeforeInstallPromptEvent | null>(null);
    const [showIosHint, setShowIosHint] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Register Service Worker
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(() => {
                // Ignore SW registration error in restricted environments
            });
        }

        // Check if already installed in standalone mode
        const isStandalone =
            window.matchMedia('(display-mode: standalone)').matches ||
            (window.navigator as Navigator & { standalone?: boolean }).standalone ===
            true;

        if (isStandalone) return;

        // Check dismiss cooldown
        const dismissedAt = localStorage.getItem(DISMISS_STORAGE_KEY);
        if (dismissedAt && Date.now() - Number(dismissedAt) < DISMISS_COOLDOWN_MS) {
            return;
        }

        // Detect iOS Safari
        const ua = window.navigator.userAgent.toLowerCase();
        const isIos = /iphone|ipad|ipod/.test(ua);
        const isSafari = /safari/.test(ua) && !/crios|fxios|chrome/.test(ua);

        if (isIos && isSafari) {
            const timer = setTimeout(() => {
                setShowIosHint(true);
                setVisible(true);
            }, 3500);
            return () => clearTimeout(timer);
        }

        const handleBeforeInstallPrompt = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e as BeforeInstallPromptEvent);
            setVisible(true);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        return () =>
            window.removeEventListener(
                'beforeinstallprompt',
                handleBeforeInstallPrompt,
            );
    }, []);

    const handleDismiss = () => {
        setVisible(false);
        localStorage.setItem(DISMISS_STORAGE_KEY, String(Date.now()));
    };

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
            setVisible(false);
        }
        setDeferredPrompt(null);
    };

    if (!visible) return null;

    return (
        <div className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md sm:inset-x-auto sm:end-5 sm:bottom-5">
            <div
                className="relative overflow-hidden rounded-2xl border border-primary/35 bg-card/95 p-4 shadow-2xl shadow-black/20 backdrop-blur-2xl">
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-l from-primary via-emerald-400 to-secondary"
                />

                <div className="flex items-start gap-3">
                    <div
                        className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/12 text-primary">
                        <Smartphone className="size-5"/>
                    </div>

                    <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-black text-foreground">
                                نصب نسخه وب‌اپلیکیشن کوچینو
                            </p>
                            <button
                                type="button"
                                onClick={handleDismiss}
                                aria-label="بستن"
                                className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X className="size-3.5"/>
                            </button>
                        </div>

                        {showIosHint ? (
                            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                                برای دسترسی سریع مثل اپلیکیشن، در نوار پایین مرورگر دکمه{' '}
                                <Share className="mx-0.5 inline size-3.5 text-primary"/>{' '}
                                <strong className="text-foreground">Share</strong> و سپس{' '}
                                <strong className="text-foreground">Add to Home Screen</strong>{' '}
                                را بزنید.
                            </p>
                        ) : (
                            <>
                                <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                                    دسترسی سریع‌تر و تمام‌صفحه به برنامه‌های تمرینی و پنل مربیگری
                                    مستقیم از صفحه اصلی گوشی.
                                </p>
                                <div className="mt-3 flex items-center gap-2">
                                    <Button
                                        type="button"
                                        size="sm"
                                        onClick={() => void handleInstallClick()}
                                        className="h-8 rounded-xl px-3.5 text-[11px] font-bold"
                                    >
                                        <Download className="size-3.5"/>
                                        <span>نصب اپلیکیشن</span>
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={handleDismiss}
                                        className="h-8 rounded-xl px-2.5 text-[11px] text-muted-foreground"
                                    >
                                        فعلاً نه
                                    </Button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}