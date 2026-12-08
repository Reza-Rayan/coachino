'use client';

import {type MouseEvent, useEffect, useState} from 'react';
import Link from 'next/link';
import {useRouter, useSearchParams} from 'next/navigation';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {zodResolver} from '@hookform/resolvers/zod';
import {AxiosError} from 'axios';
import {toast} from 'sonner';
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Dumbbell,
    Edit3,
    Loader2,
    RefreshCw,
    Smartphone,
    Sparkles,
    User,
} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {AUTH_PAGE_CONTENT} from '@/constants';
import {sendOtp, verifyOtp} from '@/services/auth.service';
import {useAuthStore} from '@/stores/auth.store';
import type {AuthLoginRole} from '@/types/auth.types';
import {resolvePostLoginRedirect} from '@/lib/auth-redirect';
import {cn} from '@/lib/utils';
import {OtpDigitInput} from './otp-digit-input';

const OTP_LENGTH = 5;
const DEFAULT_RESEND_SECONDS = 180;

function normalizePhone(raw: string): string {
    return raw
        .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
        .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
        .replace(/\D/g, '');
}

function formatDisplayPhone(raw: string): string {
    const digits = normalizePhone(raw).slice(0, 11);
    if (digits.length <= 4) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
}

const phoneSchema = z.object({
    phone: z
        .string()
        .min(1, AUTH_PAGE_CONTENT.phoneStep.validation.required)
        .transform(normalizePhone)
        .refine((val) => /^09\d{9}$/.test(val), {
            message: AUTH_PAGE_CONTENT.phoneStep.validation.invalid,
        }),
});

type PhoneFormValues = z.infer<typeof phoneSchema>;

function extractErrorMessage(err: unknown): string {
    if (err instanceof AxiosError) {
        const msg = err.response?.data?.message;
        if (Array.isArray(msg)) return msg[0];
        if (typeof msg === 'string' && msg.trim()) return msg;
    }
    return 'خطایی در ارتباط با سرور رخ داد. لطفاً دوباره تلاش کنید.';
}

interface LoginFormCardProps {
    selectedRole: AuthLoginRole;
    onRoleChange: (role: AuthLoginRole) => void;
}

export function LoginFormCard({
                                  selectedRole,
                                  onRoleChange,
                              }: LoginFormCardProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const {user, accessToken, _hasHydrated, setAuth} = useAuthStore();

    const redirectTarget = searchParams.get('redirect');
    const isCoach = selectedRole === 'COACH';

    const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
    const [submittedPhone, setSubmittedPhone] = useState('');
    const [otpCode, setOtpCode] = useState('');
    const [totalSeconds, setTotalSeconds] = useState(DEFAULT_RESEND_SECONDS);
    const [secondsLeft, setSecondsLeft] = useState(0);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const [devDebugCode, setDevDebugCode] = useState<string | null>(null);
    const [spotlight, setSpotlight] = useState({x: 50, y: 50, active: false});

    const copy = AUTH_PAGE_CONTENT;

    const {
        register,
        setValue,
        watch,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<PhoneFormValues>({
        resolver: zodResolver(phoneSchema),
        defaultValues: {phone: ''},
    });

    const phoneValue = watch('phone');

    useEffect(() => {
        if (_hasHydrated && accessToken && user) {
            router.replace(resolvePostLoginRedirect(redirectTarget, user.role));
        }
    }, [_hasHydrated, accessToken, user, redirectTarget, router]);

    useEffect(() => {
        if (step !== 'OTP' || secondsLeft <= 0) return;
        const timer = setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [step, secondsLeft]);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpotlight({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
        });
    };

    const onSendOtpSubmit = async (values: PhoneFormValues) => {
        setServerError(null);
        setDevDebugCode(null);

        try {
            const res = await sendOtp({
                phone: values.phone,
            });

            const duration = res?.expiresIn ?? DEFAULT_RESEND_SECONDS;
            setSubmittedPhone(values.phone);
            setOtpCode('');
            setTotalSeconds(duration);
            setSecondsLeft(duration);
            if (res?.debugCode) {
                setDevDebugCode(res.debugCode);
            }
            setStep('OTP');
        } catch (err) {
            setServerError(extractErrorMessage(err));
        }
    };

    const handleResendOtp = async () => {
        if (secondsLeft > 0 || isResending) return;
        setServerError(null);
        setIsResending(true);

        try {
            const res = await sendOtp({
                phone: submittedPhone,
            });
            const duration = res?.expiresIn ?? DEFAULT_RESEND_SECONDS;
            setOtpCode('');
            setTotalSeconds(duration);
            setSecondsLeft(duration);
            if (res?.debugCode) {
                setDevDebugCode(res.debugCode);
            }
        } catch (err) {
            setServerError(extractErrorMessage(err));
        } finally {
            setIsResending(false);
        }
    };

    const handleVerifyOtp = async (codeToVerify = otpCode) => {
        if (codeToVerify.length < OTP_LENGTH) {
            setServerError(copy.otpStep.validation.incomplete);
            return;
        }

        setServerError(null);
        setIsVerifying(true);

        try {
            const session = await verifyOtp({
                phone: submittedPhone,
                code: codeToVerify,
            });

            setAuth({
                user: session.user,
                accessToken: session.accessToken,
            });

            const cleanUserName = session.user?.fullName
                ?.replace(/\(.*?\)/g, '')
                .trim();

            toast.success(copy.toast.loginSuccessTitle, {
                description: cleanUserName
                    ? `${copy.toast.loginSuccessDescriptionPrefix} ${cleanUserName} عزیز، ${copy.toast.loginSuccessDescriptionSuffix}`
                    : copy.toast.loginSuccessDescriptionSuffix,
            });

            const destination = resolvePostLoginRedirect(
                redirectTarget,
                session.user?.role,
            );
            router.replace(destination);
        } catch (err) {
            setServerError(extractErrorMessage(err));
        } finally {
            setIsVerifying(false);
        }
    };

    const handleOtpChange = (val: string) => {
        setOtpCode(val);
        if (serverError) setServerError(null);
        if (val.length === OTP_LENGTH && !isVerifying) {
            void handleVerifyOtp(val);
        }
    };

    const formatTimer = (sec: number) => {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const progressRatio = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
    const circleCircumference = 2 * Math.PI * 10;

    return (
        <div className="w-full max-w-md">
            {/* Top Back Link */}
            <div className="mb-5">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                >
                    <ArrowRight className="size-3.5"/>
                    <span>{copy.backToHome}</span>
                </Link>
            </div>

            {/* Main Glass Card with Mouse Spotlight */}
            <div
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setSpotlight((s) => ({...s, active: false}))}
                className={cn(
                    'relative overflow-hidden rounded-[2.25rem] border bg-card/90 p-6 shadow-2xl backdrop-blur-2xl transition-colors duration-500 sm:p-8',
                    isCoach
                        ? 'border-secondary/35 shadow-secondary/[0.06]'
                        : 'border-primary/35 shadow-primary/[0.06]',
                )}
            >
                {/* Top Accent Gradient Bar */}
                <div
                    aria-hidden="true"
                    className={cn(
                        'absolute inset-x-0 top-0 h-1 transition-all duration-500',
                        isCoach
                            ? 'bg-gradient-to-l from-secondary via-amber-400 to-primary'
                            : 'bg-gradient-to-l from-primary via-emerald-400 to-secondary',
                    )}
                />

                {/* Cursor Spotlight Effect */}
                <div
                    aria-hidden="true"
                    style={{
                        opacity: spotlight.active ? 1 : 0,
                        background: `radial-gradient(280px circle at ${spotlight.x}px ${spotlight.y}px, ${
                            isCoach
                                ? 'oklch(0.70 0.185 45 / 0.11)'
                                : 'oklch(0.68 0.175 160 / 0.11)'
                        }, transparent 75%)`,
                    }}
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                />

                <div className="relative z-10">
                    {/* Logo & Header */}
                    <div className="flex flex-col items-center text-center">
                        <Link href="/" className="inline-flex items-center">
                            <img
                                src="/logos/coachino-logo-light.svg"
                                alt="کوچینو"
                                className="h-9 w-auto object-contain dark:hidden"
                            />
                            <img
                                src="/logos/coachino-logo-dark.svg"
                                alt="کوچینو"
                                className="hidden h-9 w-auto object-contain dark:block"
                            />
                        </Link>

                        <span
                            className={cn(
                                'mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors duration-300',
                                isCoach
                                    ? 'border-secondary/30 bg-secondary/10 text-secondary'
                                    : 'border-primary/30 bg-primary/10 text-primary',
                            )}
                        >
              <Sparkles className="size-3"/>
                            {copy.brand.badge}
            </span>

                        <h1 className="mt-3 text-xl font-black tracking-tight text-foreground sm:text-2xl">
                            {copy.brand.title}
                        </h1>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            {copy.brand.subtitle}
                        </p>
                    </div>

                    {/* Segmented Role Switcher with Sliding Pill */}
                    {step === 'PHONE' && (
                        <div className="mt-6">
                            <div
                                className="relative grid grid-cols-2 rounded-2xl border border-border/80 bg-background/75 p-1">
                                <div
                                    aria-hidden="true"
                                    className={cn(
                                        'absolute inset-y-1 w-[calc(50%-0.25rem)] rounded-xl shadow-sm transition-all duration-300 ease-out',
                                        isCoach
                                            ? 'start-[calc(50%+0.125rem)] bg-secondary'
                                            : 'start-1 bg-primary',
                                    )}
                                />

                                <button
                                    type="button"
                                    onClick={() => onRoleChange('CLIENT')}
                                    className={cn(
                                        'relative z-10 flex items-center justify-center gap-2 py-2.5 text-xs font-black transition-colors duration-200',
                                        !isCoach
                                            ? 'text-primary-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    <User className="size-4"/>
                                    <span>{copy.roles.CLIENT.label}</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => onRoleChange('COACH')}
                                    className={cn(
                                        'relative z-10 flex items-center justify-center gap-2 py-2.5 text-xs font-black transition-colors duration-200',
                                        isCoach
                                            ? 'text-secondary-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )}
                                >
                                    <Dumbbell className="size-4"/>
                                    <span>{copy.roles.COACH.label}</span>
                                </button>
                            </div>

                            <p className="mt-2 text-center text-[11px] font-medium text-muted-foreground">
                                {copy.roles[selectedRole].description}
                            </p>
                        </div>
                    )}

                    {/* Server Error Alert */}
                    {serverError && (
                        <div
                            role="alert"
                            className="mt-5 flex items-start gap-2 rounded-xl border border-destructive/35 bg-destructive/10 p-3 text-xs font-medium text-destructive"
                        >
                            <AlertCircle className="mt-0.5 size-4 shrink-0"/>
                            <span>{serverError}</span>
                        </div>
                    )}

                    {/* Dev Debug Code Hint */}
                    {devDebugCode && step === 'OTP' && (
                        <div
                            className="mt-4 rounded-xl border border-primary/30 bg-primary/10 px-3 py-2 text-center text-xs font-bold text-primary">
                            کد تست محیط توسعه: <span dir="ltr">{devDebugCode}</span>
                        </div>
                    )}

                    {/* Step 1: Formatted Phone Input */}
                    {step === 'PHONE' ? (
                        <form
                            onSubmit={handleSubmit(onSendOtpSubmit)}
                            className="mt-6 space-y-4"
                            noValidate
                        >
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="mb-1.5 block text-xs font-bold text-foreground"
                                >
                                    {copy.phoneStep.label}
                                </label>
                                <div className="relative">
                                    <Smartphone
                                        className={cn(
                                            'pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 transition-colors',
                                            isCoach ? 'text-secondary' : 'text-primary',
                                        )}
                                    />
                                    <input
                                        id="phone"
                                        type="tel"
                                        dir="ltr"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        placeholder={copy.phoneStep.placeholder}
                                        {...register('phone')}
                                        value={formatDisplayPhone(phoneValue || '')}
                                        onChange={(e) => {
                                            const formatted = formatDisplayPhone(e.target.value);
                                            setValue('phone', formatted, {
                                                shouldValidate: Boolean(errors.phone),
                                            });
                                        }}
                                        className={cn(
                                            'h-12 w-full rounded-xl border bg-background/85 ps-10 pe-4 text-left font-mono text-base font-bold tracking-wider text-foreground placeholder:text-muted-foreground/50 transition-colors focus:outline-none',
                                            errors.phone
                                                ? 'border-destructive focus:border-destructive'
                                                : isCoach
                                                    ? 'border-border/80 focus:border-secondary'
                                                    : 'border-border/80 focus:border-primary',
                                        )}
                                    />
                                </div>
                                {errors.phone ? (
                                    <p className="mt-1.5 text-[11px] font-semibold text-destructive">
                                        {errors.phone.message}
                                    </p>
                                ) : (
                                    <p className="mt-1.5 text-[11px] text-muted-foreground">
                                        {copy.phoneStep.helperText}
                                    </p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                disabled={isSubmitting}
                                variant={isCoach ? 'secondary' : 'default'}
                                className="group h-12 w-full rounded-2xl text-xs font-bold shadow-lg"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin"/>
                                        <span>{copy.phoneStep.submittingLabel}</span>
                                    </>
                                ) : (
                                    <>
                                        <span>{copy.phoneStep.submitLabel}</span>
                                        <ArrowLeft
                                            className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                                    </>
                                )}
                            </Button>
                        </form>
                    ) : (
                        /* Step 2: OTP Verification with Circular Countdown */
                        <div className="mt-6 space-y-5">
                            <div className="rounded-2xl border border-border/75 bg-background/75 p-4 text-center">
                                <p className="text-xs font-black text-foreground">
                                    {copy.otpStep.title}
                                </p>
                                <p className="mt-1 text-[11px] text-muted-foreground">
                                    {copy.otpStep.sentToPrefix}{' '}
                                    <strong dir="ltr" className="font-mono text-foreground">
                                        {formatDisplayPhone(submittedPhone)}
                                    </strong>{' '}
                                    {copy.otpStep.sentToSuffix}
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setStep('PHONE');
                                        setServerError(null);
                                        setOtpCode('');
                                    }}
                                    className={cn(
                                        'mt-2.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors',
                                        isCoach
                                            ? 'bg-secondary/10 text-secondary hover:bg-secondary/15'
                                            : 'bg-primary/10 text-primary hover:bg-primary/15',
                                    )}
                                >
                                    <Edit3 className="size-3"/>
                                    <span>{copy.otpStep.editPhoneLabel}</span>
                                </button>
                            </div>

                            <OtpDigitInput
                                length={OTP_LENGTH}
                                value={otpCode}
                                onChange={handleOtpChange}
                                disabled={isVerifying}
                                hasError={Boolean(serverError)}
                            />

                            {/* Circular Timer / Resend Trigger */}
                            <div className="flex items-center justify-center">
                                {secondsLeft > 0 ? (
                                    <div
                                        className="inline-flex items-center gap-2 rounded-full border border-border/75 bg-background/75 px-3.5 py-1.5 text-xs text-muted-foreground">
                                        <svg className="size-5 -rotate-90" viewBox="0 0 24 24">
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                fill="none"
                                                stroke="var(--border)"
                                                strokeWidth="2.5"
                                            />
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                fill="none"
                                                stroke={isCoach ? 'var(--secondary)' : 'var(--primary)'}
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeDasharray={circleCircumference}
                                                strokeDashoffset={
                                                    circleCircumference * (1 - progressRatio)
                                                }
                                                className="transition-[stroke-dashoffset] duration-1000 linear"
                                            />
                                        </svg>
                                        <span>{copy.otpStep.resendPrefix}</span>
                                        <span
                                            dir="ltr"
                                            className="font-mono font-black text-foreground"
                                        >
                      {formatTimer(secondsLeft)}
                    </span>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        disabled={isResending}
                                        onClick={handleResendOtp}
                                        className={cn(
                                            'inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition-all disabled:opacity-60',
                                            isCoach
                                                ? 'border-secondary/35 bg-secondary/10 text-secondary hover:bg-secondary/15'
                                                : 'border-primary/35 bg-primary/10 text-primary hover:bg-primary/15',
                                        )}
                                    >
                                        <RefreshCw
                                            className={cn('size-3.5', isResending && 'animate-spin')}
                                        />
                                        <span>{copy.otpStep.resendActionLabel}</span>
                                    </button>
                                )}
                            </div>

                            <Button
                                type="button"
                                size="lg"
                                disabled={isVerifying || otpCode.length < OTP_LENGTH}
                                onClick={() => void handleVerifyOtp()}
                                variant={isCoach ? 'secondary' : 'default'}
                                className="group h-12 w-full rounded-2xl text-xs font-bold shadow-lg"
                            >
                                {isVerifying ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin"/>
                                        <span>{copy.otpStep.submittingLabel}</span>
                                    </>
                                ) : (
                                    <>
                                        <span>{copy.otpStep.submitLabel}</span>
                                        <ArrowLeft
                                            className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                                    </>
                                )}
                            </Button>
                        </div>
                    )}

                    <p className="mt-6 text-center text-[11px] leading-relaxed text-muted-foreground/80">
                        {copy.termsNote}
                    </p>
                </div>
            </div>
        </div>
    );
}