'use client';

import {useState} from 'react';
import {BookTemplate, Dumbbell, FolderOpen, Plus, Users, Utensils,} from 'lucide-react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {useCoachClients} from '@/hooks/coaching';
import {useClientPrograms, useDeleteProgram, useProgramTemplates,} from '@/hooks/programs';
import type {Program} from '@/types/program.types';
import {AssignTemplateModal} from './assign-template-modal';
import {ProgramBuilderModal} from './program-builder-modal';
import {ProgramCard} from './program-card';
import {ProgramPreviewModal} from './program-preview-modal';

interface ProgramsWorkspaceProps {
    programType: 'WORKOUT' | 'DIET';
}

export function ProgramsWorkspace({programType}: ProgramsWorkspaceProps) {
    const isWorkout = programType === 'WORKOUT';

    const [activeTab, setActiveTab] = useState<'CLIENT_PROGRAMS' | 'TEMPLATES'>(
        'CLIENT_PROGRAMS',
    );
    const [selectedClientId, setSelectedClientId] = useState<string>('');

    const [builderOpen, setBuilderOpen] = useState(false);
    const [builderTemplateMode, setBuilderTemplateMode] = useState(false);
    const [editingProgram, setEditingProgram] = useState<Program | null>(null);
    const [previewProgram, setPreviewProgram] = useState<Program | null>(null);
    const [assigningTemplate, setAssigningTemplate] = useState<Program | null>(
        null,
    );

    const {data: clientsData, isLoading: isClientsLoading} = useCoachClients({
        page: 1,
        limit: 50,
        status: 'ACTIVE',
    });

    const clients = clientsData?.items ?? [];
    const effectiveClientId =
        selectedClientId || (clients.length > 0 ? clients[0].client.id : '');

    const {data: clientPrograms = [], isLoading: isClientProgramsLoading} =
        useClientPrograms(effectiveClientId || null);

    const {data: templates = [], isLoading: isTemplatesLoading} =
        useProgramTemplates({type: programType});

    const deleteProgram = useDeleteProgram();

    const filteredClientPrograms = clientPrograms.filter(
        (p) => p.type === programType,
    );

    const handleOpenCreateProgram = () => {
        setEditingProgram(null);
        setBuilderTemplateMode(activeTab === 'TEMPLATES');
        setBuilderOpen(true);
    };

    const handleDeleteProgram = (program: Program) => {
        if (!window.confirm(`آیا از حذف «${program.title}» مطمئن هستید؟`)) return;
        deleteProgram.mutate(program.id, {
            onSuccess: () => {
                toast.success('برنامه با موفقیت حذف شد.');
            },
            onError: () => {
                toast.error('خطا در حذف برنامه.');
            },
        });
    };

    return (
        <div className="space-y-6">
            <section
                className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-gradient-to-bl from-primary/14 via-card to-card p-6 shadow-sm sm:p-8">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-2 text-start">
                        <div
                            className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-extrabold text-primary">
                            {isWorkout ? (
                                <Dumbbell className="size-3.5"/>
                            ) : (
                                <Utensils className="size-3.5"/>
                            )}
                            <span>
                {isWorkout
                    ? 'مدیریت برنامه‌های تمرینی'
                    : 'مدیریت برنامه‌های تغذیه و رژیم'}
              </span>
                        </div>

                        <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
                            {isWorkout
                                ? 'طراحی تمرینات اختصاصی و قالب‌های آماده'
                                : 'تنظیم برنامه غذایی، کالری و درشت‌مغذی‌ها'}
                        </h1>

                        <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {isWorkout
                                ? 'برنامه‌های تمرینی چندروزه بسازید، از هوش مصنوعی برای پیش‌نویس سریع کمک بگیرید یا قالب‌های آماده را به شاگردان اختصاص دهید.'
                                : 'برنامه‌های تغذیه روزانه همراه با میزان کالری و ماکروها را برای شاگردان ثبت کنید یا در قالب‌های آماده ذخیره نمایید.'}
                        </p>
                    </div>

                    <Button
                        onClick={handleOpenCreateProgram}
                        className="h-11 rounded-2xl px-5 text-xs font-black shadow-md shadow-primary/20"
                    >
                        <Plus className="size-4"/>
                        <span>
              {activeTab === 'TEMPLATES'
                  ? 'ساخت قالب آماده جدید'
                  : isWorkout
                      ? 'طراحی برنامه تمرینی جدید'
                      : 'طراحی برنامه تغذیه جدید'}
            </span>
                    </Button>
                </div>
            </section>

            <div
                className="flex flex-col gap-3 rounded-3xl border border-border/80 bg-card/85 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab('CLIENT_PROGRAMS')}
                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                            activeTab === 'CLIENT_PROGRAMS'
                                ? 'bg-primary text-primary-foreground shadow-xs'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                    >
                        <Users className="size-3.5"/>
                        <span>برنامه‌های شاگردان</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('TEMPLATES')}
                        className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                            activeTab === 'TEMPLATES'
                                ? 'bg-primary text-primary-foreground shadow-xs'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                    >
                        <BookTemplate className="size-3.5"/>
                        <span>قالب‌های آماده من ({templates.length})</span>
                    </button>
                </div>

                {activeTab === 'CLIENT_PROGRAMS' && (
                    <div className="flex items-center gap-2.5">
            <span className="shrink-0 text-xs font-bold text-muted-foreground">
              انتخاب شاگرد:
            </span>
                        <select
                            value={effectiveClientId}
                            onChange={(e) => setSelectedClientId(e.target.value)}
                            disabled={isClientsLoading || clients.length === 0}
                            className="h-10 min-w-52 rounded-xl border border-border/80 bg-background/80 px-3 text-xs font-bold text-foreground focus:border-primary focus:outline-none"
                        >
                            {clients.length === 0 ? (
                                <option value="">هیچ شاگرد فعالی ندارید</option>
                            ) : (
                                clients.map((rel) => (
                                    <option key={rel.client.id} value={rel.client.id}>
                                        {rel.client.fullName?.trim() || rel.client.phone}
                                    </option>
                                ))
                            )}
                        </select>
                    </div>
                )}
            </div>

            {activeTab === 'CLIENT_PROGRAMS' ? (
                isClientsLoading || isClientProgramsLoading ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {Array.from({length: 3}).map((_, i) => (
                            <div
                                key={i}
                                className="h-56 animate-pulse rounded-3xl border border-border/60 bg-card/60"
                            />
                        ))}
                    </div>
                ) : clients.length === 0 ? (
                    <div
                        className="flex min-h-[38vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                        <Users className="size-10 text-muted-foreground"/>
                        <h3 className="mt-3 text-base font-black text-foreground">
                            هنوز شاگرد فعالی در لیست شما نیست
                        </h3>
                        <p className="mt-1 max-w-md text-xs text-muted-foreground">
                            ابتدا از بخش «شاگردان من» یک ورزشکار اضافه کنید یا در تب «قالب‌های
                            آماده من» برنامه‌های پیش‌فرض خود را بسازید.
                        </p>
                    </div>
                ) : filteredClientPrograms.length === 0 ? (
                    <div
                        className="flex min-h-[38vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                        <FolderOpen className="size-10 text-primary"/>
                        <h3 className="mt-3 text-base font-black text-foreground">
                            {isWorkout
                                ? 'برنامه تمرینی برای این شاگرد ثبت نشده است'
                                : 'برنامه تغذیه‌ای برای این شاگرد ثبت نشده است'}
                        </h3>
                        <p className="mt-1 max-w-md text-xs text-muted-foreground">
                            می‌توانید یک برنامه جدید طراحی کنید یا از قالب‌های آماده خود یکی را
                            برای این شاگرد ارسال نمایید.
                        </p>
                        <Button
                            onClick={handleOpenCreateProgram}
                            className="mt-4 h-10 rounded-xl px-5 text-xs font-bold"
                        >
                            <Plus className="size-4"/>
                            <span>ساخت اولین برنامه</span>
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {filteredClientPrograms.map((program) => (
                            <ProgramCard
                                key={program.id}
                                program={program}
                                onPreview={setPreviewProgram}
                                onEdit={(item) => {
                                    setEditingProgram(item);
                                    setBuilderOpen(true);
                                }}
                                onDelete={handleDeleteProgram}
                            />
                        ))}
                    </div>
                )
            ) : isTemplatesLoading ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {Array.from({length: 3}).map((_, i) => (
                        <div
                            key={i}
                            className="h-56 animate-pulse rounded-3xl border border-border/60 bg-card/60"
                        />
                    ))}
                </div>
            ) : templates.length === 0 ? (
                <div
                    className="flex min-h-[38vh] flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 text-center">
                    <BookTemplate className="size-10 text-primary"/>
                    <h3 className="mt-3 text-base font-black text-foreground">
                        هنوز قالب آماده‌ای نساخته‌اید
                    </h3>
                    <p className="mt-1 max-w-md text-xs text-muted-foreground">
                        با ساخت قالب‌های آماده، می‌توانید یک برنامه استاندارد را تنها با یک
                        کلیک برای شاگردان مختلف ارسال کنید.
                    </p>
                    <Button
                        onClick={() => {
                            setEditingProgram(null);
                            setBuilderTemplateMode(true);
                            setBuilderOpen(true);
                        }}
                        className="mt-4 h-10 rounded-xl px-5 text-xs font-bold"
                    >
                        <Plus className="size-4"/>
                        <span>ساخت اولین قالب آماده</span>
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {templates.map((template) => (
                        <ProgramCard
                            key={template.id}
                            program={template}
                            onPreview={setPreviewProgram}
                            onEdit={(item) => {
                                setEditingProgram(item);
                                setBuilderOpen(true);
                            }}
                            onDelete={handleDeleteProgram}
                            onAssignTemplate={setAssigningTemplate}
                        />
                    ))}
                </div>
            )}

            <ProgramBuilderModal
                open={builderOpen}
                onClose={() => {
                    setBuilderOpen(false);
                    setEditingProgram(null);
                }}
                programType={programType}
                clients={clients}
                defaultClientId={effectiveClientId}
                defaultIsTemplate={builderTemplateMode}
                editingProgram={editingProgram}
            />

            <ProgramPreviewModal
                program={previewProgram}
                onClose={() => setPreviewProgram(null)}
            />

            <AssignTemplateModal
                template={assigningTemplate}
                clients={clients}
                onClose={() => setAssigningTemplate(null)}
            />
        </div>
    );
}