'use client';

import {useState} from 'react';
import {Check, Copy, CreditCard, ShieldCheck, UserCheck,} from 'lucide-react';
import {COACH_PROFILE_CONTENT} from '@/constants';

interface CoachPaymentCardProps {
    paymentInfo?: {
        cardNumber: string | null;
        cardOwnerName: string | null;
    } | null;
}

function formatCardNumber(raw: string): string {
    const digits = raw.replace(/\D/g, '');
    return digits.replace(/(.{4})/g, '$1 - ').replace(/ - $/, '');
}

export function CoachPaymentCard({paymentInfo}: CoachPaymentCardProps) {
    const [copied, setCopied] = useState(false);

    const cardNumber = paymentInfo?.cardNumber?.trim() || null;
    const cardOwnerName = paymentInfo?.cardOwnerName?.trim() || null;

    if (!cardNumber && !cardOwnerName) return null;

    const copy = COACH_PROFILE_CONTENT.paymentInfo;

    const handleCopyCard = async () => {
        if (!cardNumber) return;
        try {
            await navigator.clipboard.writeText(cardNumber.replace(/\D/g, ''));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Ignore if clipboard blocked
        }
    };

    return (
        <section
            className="relative overflow-hidden rounded-[1.75rem] border border-border/80 bg-card/85 p-5 shadow-xl shadow-black/[0.03] backdrop-blur-xl sm:p-7 dark:shadow-black/30">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -start-16 size-48 rounded-full bg-secondary/10 blur-3xl"
            />

            <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
            <span
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
              <ShieldCheck className="size-3.5"/>
                {copy.badge}
            </span>
                        <h2 className="mt-2.5 text-base font-black text-foreground sm:text-lg">
                            {copy.title}
                        </h2>
                    </div>

                    {cardNumber && (
                        <button
                            type="button"
                            onClick={handleCopyCard}
                            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border/80 bg-background/85 px-3 text-xs font-bold text-foreground transition-all hover:border-primary/45 hover:text-primary"
                        >
                            {copied ? (
                                <>
                                    <Check className="size-3.5 text-primary"/>
                                    <span className="text-primary">{copy.copiedCardLabel}</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="size-3.5"/>
                                    <span>{copy.copyCardLabel}</span>
                                </>
                            )}
                        </button>
                    )}
                </div>

                {/* Visual Bank Card Box */}
                <div
                    className="mt-5 rounded-2xl border border-primary/25 bg-gradient-to-l from-background/95 via-background/85 to-primary/8 p-4 sm:p-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        {cardNumber && (
                            <div>
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <CreditCard className="size-3.5 text-primary"/>
                    {copy.cardNumberLabel}
                </span>
                                <p
                                    dir="ltr"
                                    className="mt-1.5 font-mono text-base font-black tracking-wider text-foreground sm:text-lg"
                                >
                                    {formatCardNumber(cardNumber)}
                                </p>
                            </div>
                        )}

                        {cardOwnerName && (
                            <div className="sm:text-end">
                <span
                    className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground sm:justify-end">
                  <UserCheck className="size-3.5 text-secondary"/>
                    {copy.ownerNameLabel}
                </span>
                                <p className="mt-1 text-sm font-black text-foreground">
                                    {cardOwnerName}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <p className="mt-3.5 text-[11px] leading-relaxed text-muted-foreground">
                    {copy.securityNote}
                </p>
            </div>
        </section>
    );
}