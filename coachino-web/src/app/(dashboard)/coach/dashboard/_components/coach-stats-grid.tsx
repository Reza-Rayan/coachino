import {
    AlertTriangle,
    Dumbbell,
    FileStack,
    Users,
} from 'lucide-react';
import type { CoachDashboardStats } from '@/types/dashboard.types';

interface CoachStatsGridProps {
    stats?: CoachDashboardStats;
}

export function CoachStatsGrid({ stats }: CoachStatsGridProps) {
    const formatNum = (val?: number) =>
        new Intl.NumberFormat('fa-IR').format(val ?? 0);

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-border/75 bg-card/80 p-5 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">
            شاگردان فعال
          </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/14 text-primary">
            <Users className="size-4.5" />
          </span>
                </div>
                <p className="mt-3.5 text-2xl font-black text-foreground">
                    {formatNum(stats?.activeClientsCount)}{' '}
                    <span className="text-xs font-bold text-muted-foreground">نفر</span>
                </p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                    کل شاگردان ثبت‌شده: {formatNum(stats?.totalClientsCount)} نفر
                </p>
            </div>

            <div className="rounded-2xl border border-border/75 bg-card/80 p-5 transition-colors hover:border-secondary/40">
                <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">
            برنامه‌های فعال
          </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-secondary/14 text-secondary">
            <Dumbbell className="size-4.5" />
          </span>
                </div>
                <p className="mt-3.5 text-2xl font-black text-foreground">
                    {formatNum(stats?.activeProgramsCount)}{' '}
                    <span className="text-xs font-bold text-muted-foreground">برنامه</span>
                </p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                    برنامه‌های در حال اجرای شاگردان
                </p>
            </div>

            <div className="rounded-2xl border border-border/75 bg-card/80 p-5 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">
            قالب‌های آماده
          </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary/14 text-primary">
            <FileStack className="size-4.5" />
          </span>
                </div>
                <p className="mt-3.5 text-2xl font-black text-foreground">
                    {formatNum(stats?.templatesCount)}{' '}
                    <span className="text-xs font-bold text-muted-foreground">قالب</span>
                </p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                    الگوهای تمرینی و تغذیه ذخیره‌شده
                </p>
            </div>

            <div className="rounded-2xl border border-border/75 bg-card/80 p-5 transition-colors hover:border-amber-500/40">
                <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-muted-foreground">
            اشتراک‌های رو به اتمام
          </span>
                    <span className="flex size-9 items-center justify-center rounded-xl bg-amber-500/14 text-amber-400">
            <AlertTriangle className="size-4.5" />
          </span>
                </div>
                <p className="mt-3.5 text-2xl font-black text-foreground">
                    {formatNum(stats?.expiringSoonCount)}{' '}
                    <span className="text-xs font-bold text-muted-foreground">نفر</span>
                </p>
                <p className="mt-1.5 text-[11px] text-muted-foreground">
                    نیازمند یادآوری تمدید دوره
                </p>
            </div>
        </section>
    );
}