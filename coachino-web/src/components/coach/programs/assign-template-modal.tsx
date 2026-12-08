'use client';

import {useEffect} from 'react';
import {zodResolver} from '@hookform/resolvers/zod';
import {Loader2, Send, X} from 'lucide-react';
import {useForm} from 'react-hook-form';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useAssignProgramTemplate} from '@/hooks/programs';
import {type AssignTemplateFormValues, assignTemplateSchema,} from '@/schemas/program.schema';
import type {CoachClientRelationship} from '@/types/coaching.types';
import type {Program} from '@/types/program.types';

interface AssignTemplateModalProps {
    template: Program | null;
    clients: CoachClientRelationship[];
    onClose: () => void;
}

export function AssignTemplateModal({
                                        template,
                                        clients,
                                        onClose,
                                    }: AssignTemplateModalProps) {
    const assignTemplate = useAssignProgramTemplate();

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<AssignTemplateFormValues>({
        resolver: zodResolver(assignTemplateSchema),
        defaultValues: {
            clientId: '',
            customTitle: '',
        },
    });

    useEffect(() => {
        if (template) {
            reset({
                clientId: '',
                customTitle: template.title,
            });
        }
    }, [template, reset]);

    if (!template) return null;

    const onSubmit = (values: AssignTemplateFormValues) => {
        assignTemplate.mutate(
            {
                templateId: template.id,
                payload: {
                    clientId: values.clientId,
                    customTitle: values.customTitle?.trim() || undefined,
                },
            },
            {
                onSuccess: () => {
                    toast.success('قالب برنامه با موفقیت به شاگرد اختصاص داده شد.');
                    onClose();
                },
                onError: () => {
                    toast.error('خطا در اختصاص قالب به شاگرد.');
                },
            },
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />

            <div
                className="relative z-10 w-full max-w-md rounded-3xl border border-border/80 bg-card p-6 text-start shadow-2xl">
                <div className="flex items-center justify-between border-b border-border/65 pb-4">
                    <div>
                        <h3 className="text-base font-black text-foreground">
                            اختصاص قالب به شاگرد
                        </h3>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                            قالب: {template.title}
                        </p>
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

                <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            انتخاب شاگرد فعال *
                        </label>
                        <select
                            {...register('clientId')}
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                        >
                            <option value="">شاگرد را انتخاب کنید...</option>
                            {clients.map((rel) => (
                                <option key={rel.client.id} value={rel.client.id}>
                                    {rel.client.fullName?.trim() || rel.client.phone} (
                                    {rel.client.phone})
                                </option>
                            ))}
                        </select>
                        {errors.clientId && (
                            <p className="text-[11px] text-destructive">
                                {errors.clientId.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-foreground">
                            عنوان سفارشی برنامه برای شاگرد (اختیاری)
                        </label>
                        <input
                            type="text"
                            {...register('customTitle')}
                            placeholder="مثلاً: برنامه اختصاصی علی - ماه اول"
                            className="h-11 w-full rounded-xl border border-border/80 bg-background/80 px-3.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                        />
                    </div>

                    <div className="flex items-center justify-end gap-2.5 border-t border-border/65 pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="h-10 rounded-xl px-4 text-xs font-bold"
                        >
                            انصراف
                        </Button>
                        <Button
                            type="submit"
                            disabled={assignTemplate.isPending}
                            className="h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            {assignTemplate.isPending ? (
                                <Loader2 className="size-4 animate-spin"/>
                            ) : (
                                <Send className="size-3.5"/>
                            )}
                            <span>تایید و ارسال</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}