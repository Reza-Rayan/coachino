'use client';

import {useState} from 'react';
import Link from 'next/link';
import {Activity, Award, BadgeCheck, Check, ChevronLeft, Share2, ShieldCheck, Sparkles,} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {COACH_PROFILE_CONTENT} from '@/constants';
import type {PublicCoachDetail} from '@/types/user.types';

interface CoachProfileHeaderProps {
    coach: PublicCoachDetail;
}

function getInitials(fullName: string | null): string {
    const fallback = COACH_PROFILE_CONTENT.header.defaultInitials;
    if (!fullName?.trim()) return fallback;
    const cleaned = fullName.replace(/\(.*?\)/g, '').trim();
    const parts = cleaned.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2);
    return `${parts[0][0]}${parts[1][0]}`;
}

export function CoachProfileHeader({coach}: CoachProfileHeaderProps) {
    const [avatarError, setAvatarError] = useState(false);
    const [logoError, setLogoError] = useState(false);
    const [copied, setCopied] = useState(false);

    const copy = COACH_PROFILE_CONTENT;
    const displayName =
        coach.fullName?.replace(/\(.*?\)/g, '').trim() || copy.header.defaultName;

    const handleShare = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback ignored if clipboard permission denied
        }
    };

    return (
        <div className="space-y-6">
            {/* Top Breadcrumb & Share Action */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <nav
                    aria-label="مسیر صفحه"
                    className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
                >
                    <Link href="/" className="transition-colors hover:text-primary">
                        {copy.breadcrumb.homeLabel}
                    </Link>
                    <ChevronLeft className="size-3.5 opacity-60"/>
                    <Link href="/coaches" className="transition-colors hover:text-primary">
                        {copy.breadcrumb.coachesLabel}
                    </Link>
                    <ChevronLeft className="size-3.5 opacity-60"/>
                    <span className="font-bold text-foreground">{displayName}</span>
                </nav>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleShare}
                    className="h-9 rounded-xl border-border/80 bg-card/80 px-3.5 text-xs font-semibold backdrop-blur-md hover:border-primary/40 hover:text-primary"
                >
                    {copied ? (
                        <>
                            <Check className="size-3.5 text-primary"/>
                            <span className="text-primary">{copy.share.copiedLabel}</span>
                        </>
                    ) : (
                        <>
                            <Share2 className="size-3.5"/>
                            <span>{copy.share.copyLabel}</span>
                        </>
                    )}
                </Button>
            </div>

            {/* Main Profile Banner Card */}
            <div
                className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-card/90 shadow-2xl shadow-black/[0.04] backdrop-blur-xl dark:shadow-black/40">
                {/* Decorative Gradient Cover */}
                <div
                    className="relative h-32 w-full overflow-hidden bg-gradient-to-l from-primary/25 via-emerald-500/15 to-secondary/25 sm:h-40">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-40"
                        style={{
                            backgroundImage: `
                linear-gradient(to right, oklch(0.68 0.175 160 / 0.14) 1px, transparent 1px),
                linear-gradient(to bottom, oklch(0.68 0.175 160 / 0.14) 1px, transparent 1px)
              `,
                            backgroundSize: '28px 28px',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"/>
                </div>
                {/* Profile Identity Row */}
                <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">
                    <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                            {/* Avatar */}
                            <div
                                className="relative size-28 shrink-0 overflow-hidden rounded-3xl border-4 border-card bg-muted shadow-xl sm:size-32">
                                {coach.avatarUrl && !avatarError ? (
                                    <img
                                        src={coach.avatarUrl}
                                        alt={displayName}
                                        onError={() => setAvatarError(true)}
                                        className="h-full w-full object-cover object-top"
                                    />
                                ) : (
                                    <div
                                        className="coachino-gradient flex h-full w-full items-center justify-center text-3xl font-black text-primary-foreground">
                                        {getInitials(coach.fullName)}
                                    </div>
                                )}
                            </div>

                            {/* Name & Badges */}
                            <div className="pb-1">
                                <div className="flex flex-wrap items-center gap-2">
                  <span
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    <span className="relative flex size-2">
                      <span
                          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"/>
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-500"/>
                    </span>
                      {copy.header.acceptingBadge}
                  </span>

                                    <span
                                        className="inline-flex items-center gap-1 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                    <Sparkles className="size-3"/>
                                        {copy.header.verifiedBadge}
                  </span>
                                </div>

                                <div className="mt-2.5 flex items-center gap-2">
                                    <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                                        {displayName}
                                    </h1>
                                    <BadgeCheck className="size-6 shrink-0 text-primary"/>
                                </div>

                                <p
                                    dir="ltr"
                                    className="mt-1 inline-block text-xs font-semibold text-muted-foreground"
                                >
                                    @{coach.slug}
                                </p>
                            </div>
                        </div>

                        {/* Coach Brand Logo (if set) */}
                        {coach.brandLogoUrl && !logoError && (
                            <div
                                className="flex items-center gap-3 self-start rounded-2xl border border-border/80 bg-background/80 p-2.5 shadow-sm backdrop-blur-md sm:self-end">
                                <img
                                    src={coach.brandLogoUrl}
                                    alt={`برند ${displayName}`}
                                    onError={() => setLogoError(true)}
                                    className="size-11 rounded-xl object-contain"
                                />
                            </div>
                        )}
                    </div>

                    {/* Bio Section */}
                    <div className="mt-6 border-t border-border/65 pt-6">
                        <h2 className="text-sm font-black text-foreground">
                            {copy.header.aboutTitle}
                        </h2>
                        <p className="mt-2.5 whitespace-pre-line text-xs leading-7 text-muted-foreground sm:text-sm">
                            {coach.bio?.trim() || copy.header.defaultBio}
                        </p>
                    </div>

                    {/* Key Coaching Highlights */}
                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {copy.header.highlights.map((item, idx) => {
                            const Icons = [Award, Activity, ShieldCheck];
                            const Icon = Icons[idx % Icons.length];
                            const isSecondary = idx === 1;

                            return (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-3 rounded-2xl border border-border/75 bg-background/65 p-3.5"
                                >
                                    <div
                                        className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${
                                            isSecondary
                                                ? 'bg-secondary/12 text-secondary'
                                                : 'bg-primary/12 text-primary'
                                        }`}
                                    >
                                        <Icon className="size-4.5"/>
                                    </div>
                                    <div>
                                        <p className="text-xs font-extrabold text-foreground">
                                            {item.title}
                                        </p>
                                        <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                                            {item.subtitle}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}