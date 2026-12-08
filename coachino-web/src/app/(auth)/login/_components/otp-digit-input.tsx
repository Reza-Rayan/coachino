'use client';

import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react';
import { cn } from '@/lib/utils';

interface OtpDigitInputProps {
    length?: number;
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    hasError?: boolean;
}

function toEnglishDigits(str: string): string {
    return str
        .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export function OtpDigitInput({
                                  length = 5,
                                  value,
                                  onChange,
                                  disabled = false,
                                  hasError = false,
                              }: OtpDigitInputProps) {
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const digits = Array.from({ length }, (_, idx) => value[idx] ?? '');

    const focusIndex = (idx: number) => {
        const target = inputRefs.current[idx];
        if (target) {
            target.focus();
            target.select();
        }
    };

    const handleChange = (idx: number, raw: string) => {
        const normalized = toEnglishDigits(raw).replace(/\D/g, '');

        if (!normalized) {
            const next = [...digits];
            next[idx] = '';
            onChange(next.join(''));
            return;
        }

        // Handle multi-digit autofill (e.g. iOS/Android SMS autofill)
        if (normalized.length > 1) {
            const sliced = normalized.slice(0, length);
            onChange(sliced);
            focusIndex(Math.min(sliced.length, length - 1));
            return;
        }

        const next = [...digits];
        next[idx] = normalized[0];
        onChange(next.join(''));

        if (idx < length - 1) {
            focusIndex(idx + 1);
        }
    };

    const handleKeyDown = (idx: number, e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace') {
            if (!digits[idx] && idx > 0) {
                const next = [...digits];
                next[idx - 1] = '';
                onChange(next.join(''));
                focusIndex(idx - 1);
            }
        } else if (e.key === 'ArrowLeft' && idx > 0) {
            focusIndex(idx - 1);
        } else if (e.key === 'ArrowRight' && idx < length - 1) {
            focusIndex(idx + 1);
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pasted = toEnglishDigits(e.clipboardData.getData('text'))
            .replace(/\D/g, '')
            .slice(0, length);
        if (!pasted) return;
        onChange(pasted);
        focusIndex(Math.min(pasted.length, length - 1));
    };

    return (
        <div dir="ltr" className="flex items-center justify-center gap-2.5 sm:gap-3">
            {digits.map((digit, idx) => (
                <input
                    key={idx}
                    ref={(el) => {
                        inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={idx === 0 ? 'one-time-code' : 'off'}
                    maxLength={length}
                    disabled={disabled}
                    value={digit}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    onPaste={handlePaste}
                    aria-label={`رقم ${idx + 1} کد تایید`}
                    className={cn(
                        'size-12 rounded-2xl border-2 bg-background/85 text-center font-mono text-lg font-black text-foreground shadow-xs transition-all focus:outline-none sm:size-13 sm:text-xl',
                        hasError
                            ? 'border-destructive/70 focus:border-destructive'
                            : digit
                                ? 'border-primary bg-primary/8 text-primary'
                                : 'border-border/80 focus:border-primary focus:ring-3 focus:ring-primary/15',
                        disabled && 'cursor-not-allowed opacity-60',
                    )}
                />
            ))}
        </div>
    );
}