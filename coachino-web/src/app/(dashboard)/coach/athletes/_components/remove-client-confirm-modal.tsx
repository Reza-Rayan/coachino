'use client';

import {AlertTriangle, Loader2, UserMinus, X} from 'lucide-react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useRemoveCoachClient} from '@/hooks/coaching';
import type {CoachClientRelationship} from '@/types/coaching.types';

interface RemoveClientConfirmModalProps {
    relationship: CoachClientRelationship | null;
    onClose: () => void;
}

export function RemoveClientConfirmModal({
                                             relationship,
                                             onClose,
                                         }: RemoveClientConfirmModalProps) {
    const removeClient = useRemoveCoachClient();

    if (!relationship) return null;

    const clientName =
        relationship.client.fullName?.trim() || relationship.client.phone;

    const handleConfirm = () => {
        removeClient.mutate(relationship.id, {
            onSuccess: () => {
                toast.success(`همکاری با ${clientName} لغو شد و ظرفیت آزاد گردید.`);
                onClose();
            },
            onError: () => {
                toast.error('خطا در لغو همکاری با شاگرد.');
            },
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <div
                className="relative z-10 w-full max-w-md rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <div
                            className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                            <AlertTriangle className="size-5"/>
                        </div>
                        <div>
                            <h3 className="text-base font-black text-foreground">
                                لغو همکاری با شاگرد
                            </h3>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                                آیا از غیرفعال‌سازی «{clientName}» مطمئن هستید؟
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن"
                        className="rounded-xl p-1.5 text-muted-foreground hover:bg-muted"
                    >
                        <X className="size-4"/>
                    </button>
                </div>

                <p className="mt-4 rounded-2xl border border-border/70 bg-background/65 p-3.5 text-xs leading-relaxed text-muted-foreground">
                    با تایید این عملیات، دوره مربیگری این ورزشکار غیرفعال شده و یک جایگاه
                    به ظرفیت فعال شما بازگردانده می‌شود. در آینده می‌توانید دوباره دوره را
                    تمدید کنید.
                </p>

                <div className="mt-5 flex items-center justify-end gap-2.5">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="h-10 rounded-xl px-4 text-xs font-bold"
                    >
                        انصراف
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        disabled={removeClient.isPending}
                        onClick={handleConfirm}
                        className="h-10 rounded-xl px-4 text-xs font-bold"
                    >
                        {removeClient.isPending ? (
                            <Loader2 className="size-4 animate-spin"/>
                        ) : (
                            <UserMinus className="size-3.5"/>
                        )}
                        <span>تایید و لغو همکاری</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}