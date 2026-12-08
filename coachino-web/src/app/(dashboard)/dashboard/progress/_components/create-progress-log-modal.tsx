'use client';

import {useEffect, useState} from 'react';
import {CheckCircle2, ClipboardCheck, Loader2, MinusCircle, Scale, X, XCircle,} from 'lucide-react';
import {ProgressPhotoUploader} from '@/components/shared/progress-photo-uploader';
import {Button} from '@/components/ui/button';
import {useMyPrograms} from '@/hooks/programs';
import {useUpsertProgressLog} from '@/hooks/progress-logs';

interface CreateProgressLogModalProps {
    open: boolean;
    onClose: () => void;
}

export function CreateProgressLogModal({
                                           open,
                                           onClose,
                                       }: CreateProgressLogModalProps) {
    const {data: programs = []} = useMyPrograms();
    const [programId, setProgramId] = useState('');
    const [dayNumber, setDayNumber] = useState(1);
    const [status, setStatus] = useState<'COMPLETED' | 'PARTIAL' | 'SKIPPED'>(
        'COMPLETED',
    );
    const [weightKg, setWeightKg] = useState('');
    const [clientNote, setClientNote] = useState('');
    const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);
    const [logDate, setLogDate] = useState(() =>
        new Date().toISOString().slice(0, 10),
    );
    const [submittedSuccess, setSubmittedSuccess] = useState(false);

    const {mutateAsync, isPending, isError} = useUpsertProgressLog();

    useEffect(() => {
        if (!programId && programs.length > 0) {
            setProgramId(programs[0].id);
            setDayNumber(programs[0].days?.[0]?.dayNumber ?? 1);
        }
    }, [programs, programId]);

    if (!open) return null;

    const selectedProgram = programs.find((p) => p.id === programId);
    const availableDays = selectedProgram?.days ?? [];

    const statusOptions = [
        {
            value: 'COMPLETED' as const,
            label: 'تکمیل کامل',
            icon: CheckCircle2,
            activeClass:
                'border-emerald-500 bg-emerald-500/15 text-emerald-500 ring-1 ring-emerald-500/30',
        },
        {
            value: 'PARTIAL' as const,
            label: 'انجام ناقص',
            icon: MinusCircle,
            activeClass:
                'border-amber-500 bg-amber-500/15 text-amber-500 ring-1 ring-amber-500/30',
        },
        {
            value: 'SKIPPED' as const,
            label: 'انجام ندادم',
            icon: XCircle,
            activeClass:
                'border-destructive bg-destructive/15 text-destructive ring-1 ring-destructive/30',
        },
    ];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!programId) return;

        const parsedWeight = weightKg.trim() ? Number(weightKg) : undefined;

        await mutateAsync({
            programId,
            dayNumber: Number(dayNumber) || 1,
            logDate,
            status,
            weightKg:
                parsedWeight !== undefined && !Number.isNaN(parsedWeight)
                    ? parsedWeight
                    : undefined,
            clientNote: clientNote.trim() || undefined,
            photoUrl,
        });

        setSubmittedSuccess(true);
        setTimeout(() => {
            setSubmittedSuccess(false);
            setClientNote('');
            setPhotoUrl(undefined);
            onClose();
        }, 900);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />

            <div
                className="relative z-10 flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-[2rem] border border-border/80 bg-card text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                            <ClipboardCheck className="size-5"/>
                        </div>
                        <div>
                            <h2 className="text-sm font-black text-foreground sm:text-base">
                                ثبت گزارش پیشرفت روزانه
                            </h2>
                            <p className="text-[11px] font-semibold text-muted-foreground">
                                ثبت وضعیت اجرا، وزن و تصویر پیشرفت برای مربی
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="rounded-xl p-2 text-muted-foreground hover:bg-muted"
                    >
                        <X className="size-4"/>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto p-6">
                    {programs.length === 0 ? (
                        <p className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs font-bold text-amber-500">
                            شما هنوز برنامه فعال تمرینی یا غذایی ندارید. پس از ارسال برنامه
                            توسط مربی می‌توانید گزارش ثبت کنید.
                        </p>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                <div className="space-y-1.5 sm:col-span-2">
                                    <label className="text-xs font-bold text-foreground">
                                        انتخاب برنامه
                                    </label>
                                    <select
                                        required
                                        value={programId}
                                        onChange={(e) => {
                                            const nextId = e.target.value;
                                            setProgramId(nextId);
                                            const found = programs.find((p) => p.id === nextId);
                                            setDayNumber(found?.days?.[0]?.dayNumber ?? 1);
                                        }}
                                        className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                                    >
                                        {programs.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.title} ({p.type === 'WORKOUT' ? 'تمرینی' : 'تغذیه'})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-foreground">
                                        روز برنامه
                                    </label>
                                    <select
                                        value={dayNumber}
                                        onChange={(e) => setDayNumber(Number(e.target.value))}
                                        className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                                    >
                                        {availableDays.length > 0 ? (
                                            availableDays.map((d) => (
                                                <option key={d.dayNumber} value={d.dayNumber}>
                                                    روز {d.dayNumber}
                                                </option>
                                            ))
                                        ) : (
                                            <option value={1}>روز ۱</option>
                                        )}
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-foreground">
                                    وضعیت اجرای امروز
                                </label>
                                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                    {statusOptions.map((opt) => {
                                        const Icon = opt.icon;
                                        const isSelected = status === opt.value;
                                        return (
                                            <button
                                                key={opt.value}
                                                type="button"
                                                onClick={() => setStatus(opt.value)}
                                                className={`flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-extrabold transition-all ${
                                                    isSelected
                                                        ? opt.activeClass
                                                        : 'border-border/75 bg-background/60 text-muted-foreground hover:border-border'
                                                }`}
                                            >
                                                <Icon className="size-4 shrink-0"/>
                                                <span>{opt.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-foreground">
                                        تاریخ گزارش
                                    </label>
                                    <input
                                        type="date"
                                        dir="ltr"
                                        required
                                        value={logDate}
                                        onChange={(e) => setLogDate(e.target.value)}
                                        className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="flex items-center gap-1 text-xs font-bold text-foreground">
                                        <Scale className="size-3.5 text-primary"/>
                                        <span>وزن امروز (اختیاری - کیلوگرم)</span>
                                    </label>
                                    <input
                                        type="number"
                                        step="0.1"
                                        min="25"
                                        max="300"
                                        dir="ltr"
                                        placeholder="مثلاً 82.4"
                                        value={weightKg}
                                        onChange={(e) => setWeightKg(e.target.value)}
                                        className="h-10 w-full rounded-xl border border-border/80 bg-background/70 px-3 text-xs font-semibold text-foreground outline-none focus:border-primary"
                                    />
                                </div>
                            </div>

                            <ProgressPhotoUploader value={photoUrl} onChange={setPhotoUrl}/>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-foreground">
                                    یادداشت برای مربی (اختیاری)
                                </label>
                                <textarea
                                    rows={3}
                                    placeholder="توضیحات تمرین، انرژی بدن یا وضعیت رژیم امروز..."
                                    value={clientNote}
                                    onChange={(e) => setClientNote(e.target.value)}
                                    className="w-full resize-none rounded-2xl border border-border/80 bg-background/70 p-3 text-xs leading-relaxed text-foreground outline-none focus:border-primary"
                                />
                            </div>
                        </>
                    )}

                    {isError && (
                        <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-bold text-destructive">
                            ثبت گزارش با خطا مواجه شد. لطفاً دوباره تلاش کنید.
                        </p>
                    )}

                    {submittedSuccess && (
                        <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/12 px-3 py-2 text-xs font-bold text-emerald-500">
                            گزارش پیشرفت شما با موفقیت ثبت شد!
                        </p>
                    )}

                    <div className="flex items-center justify-end gap-2 border-t border-border/70 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="h-10 rounded-xl px-4 text-xs font-bold"
                        >
                            بستن
                        </Button>
                        {programs.length > 0 && (
                            <Button
                                type="submit"
                                disabled={isPending || !programId}
                                className="h-10 rounded-xl px-5 text-xs font-black"
                            >
                                {isPending && <Loader2 className="size-4 animate-spin"/>}
                                <span>ثبت گزارش</span>
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}