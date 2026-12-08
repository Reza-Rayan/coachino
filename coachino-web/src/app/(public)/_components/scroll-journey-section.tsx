'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
    ArrowLeft,
    Award,
    BadgeCheck,
    CheckCircle2,
    Dumbbell,
    Flame,
    LineChart,
    MessageSquareText,
    Sparkles,
    Target,
    UserCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HOME_CONTENT } from '@/constants';
import { cn } from '@/lib/utils';

interface Point {
    x: number;
    y: number;
}

function buildJourneyWithLogoLoop(
    points: Point[],
    logoCenter: Point | null,
    logoRadius: number,
): string {
    if (points.length < 2) return '';

    let d = `M ${points[0].x} ${points[0].y}`;

    for (let i = 0; i < points.length - 1; i++) {
        const curr = points[i];
        const next = points[i + 1];
        const midY = (curr.y + next.y) / 2;
        d += ` C ${curr.x} ${midY}, ${next.x} ${midY}, ${next.x} ${next.y}`;
    }

    if (logoCenter) {
        const last = points[points.length - 1];
        const cx = logoCenter.x;
        const cy = logoCenter.y;
        const r = logoRadius;
        const k = r * 0.55228475;

        const topX = cx;
        const topY = cy - r;
        const midY = (last.y + topY) / 2;

        d += ` C ${last.x} ${midY}, ${topX} ${midY}, ${topX} ${topY}`;
        d += ` C ${cx + k} ${cy - r}, ${cx + r} ${cy - k}, ${cx + r} ${cy}`;
        d += ` C ${cx + r} ${cy + k}, ${cx + k} ${cy + r}, ${cx} ${cy + r}`;
        d += ` C ${cx - k} ${cy + r}, ${cx - r} ${cy + k}, ${cx - r} ${cy}`;
        d += ` C ${cx - r} ${cy - k}, ${cx - k} ${cy - r}, ${cx} ${cy - r}`;
    }

    return d;
}

export function ScrollJourneySection() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackWrapperRef = useRef<HTMLDivElement>(null);
    const svgPathRef = useRef<SVGPathElement>(null);
    const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
    const logoOrbRef = useRef<HTMLDivElement>(null);

    const [svgSize, setSvgSize] = useState({ width: 1000, height: 2200 });
    const [pathData, setPathData] = useState('');
    const [nodeCoords, setNodeCoords] = useState<Point[]>([]);
    const [totalLength, setTotalLength] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [headPos, setHeadPos] = useState<Point>({ x: 0, y: 0 });
    const [stationProgressList, setStationProgressList] = useState<number[]>([
        0, 0, 0,
    ]);
    const [logoProgress, setLogoProgress] = useState(0);

    const copy = HOME_CONTENT.scrollJourney;

    const measureGeometry = useCallback(() => {
        const wrapper = trackWrapperRef.current;
        if (!wrapper) return;

        const wrapperRect = wrapper.getBoundingClientRect();
        const width = wrapperRect.width;
        const height = wrapperRect.height;

        const measuredNodes: Point[] = [];
        nodeRefs.current.forEach((el) => {
            if (!el) return;
            const r = el.getBoundingClientRect();
            measuredNodes.push({
                x: r.left - wrapperRect.left + r.width / 2,
                y: r.top - wrapperRect.top + r.height / 2,
            });
        });

        if (measuredNodes.length === 0) return;

        let logoCenter: Point | null = null;
        let logoRadius = 68;

        if (logoOrbRef.current) {
            const lr = logoOrbRef.current.getBoundingClientRect();
            logoCenter = {
                x: lr.left - wrapperRect.left + lr.width / 2,
                y: lr.top - wrapperRect.top + lr.height / 2,
            };
            logoRadius = Math.max(lr.width, lr.height) / 2 + 12;
        }

        const startPoint: Point = { x: width / 2, y: 0 };
        const allPoints = [startPoint, ...measuredNodes];

        setSvgSize({ width, height });
        setNodeCoords(measuredNodes);
        setPathData(buildJourneyWithLogoLoop(allPoints, logoCenter, logoRadius));
    }, []);

    useEffect(() => {
        measureGeometry();
        const t1 = setTimeout(measureGeometry, 200);
        const t2 = setTimeout(measureGeometry, 700);
        window.addEventListener('resize', measureGeometry, { passive: true });
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            window.removeEventListener('resize', measureGeometry);
        };
    }, [measureGeometry]);

    useEffect(() => {
        const pathEl = svgPathRef.current;
        if (!pathEl || !pathData) return;
        const len = pathEl.getTotalLength();
        setTotalLength(len);
    }, [pathData]);

    useEffect(() => {
        let rafId: number | null = null;

        const handleScroll = () => {
            const wrapper = trackWrapperRef.current;
            if (!wrapper) return;

            const rect = wrapper.getBoundingClientRect();
            const vh = window.innerHeight;

            const startLine = vh * 0.72;
            const endLine = vh * 0.52;
            const distance = rect.height - (startLine - endLine);

            const raw = (startLine - rect.top) / Math.max(distance, 1);
            const clamped = Math.min(1, Math.max(0, raw));

            setScrollProgress(clamped);

            // Update station progress based on vertical scroll position (works seamlessly on both mobile and desktop)
            const wrapperScrollY = clamped * rect.height;

            const nextStationProgress = nodeCoords.map((node, i) => {
                const targetY =
                    node.y > 0
                        ? node.y
                        : ((i + 1) / (nodeCoords.length + 1)) * rect.height;
                const delta = wrapperScrollY - (targetY - 240);
                return Math.min(1, Math.max(0, delta / 300));
            });
            setStationProgressList(nextStationProgress);

            const finaleRaw = (clamped - 0.8) / 0.2;
            setLogoProgress(Math.min(1, Math.max(0, finaleRaw)));

            const pathEl = svgPathRef.current;
            if (pathEl && totalLength > 0) {
                const currentLen = totalLength * clamped;
                const pt = pathEl.getPointAtLength(currentLen);
                setHeadPos({ x: pt.x, y: pt.y });
            }
        };

        const onScroll = () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(handleScroll);
        };

        handleScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', onScroll);
        };
    }, [totalLength, nodeCoords]);

    const dashOffset = totalLength * (1 - scrollProgress);
    const isLogoEnergized = logoProgress > 0.65;

    return (
        <section
            ref={sectionRef}
            id="how-it-works"
            className="relative isolate overflow-x-clip py-20 sm:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div
                    style={{
                        transform: `translate3d(0, ${(scrollProgress - 0.5) * 200}px, 0)`,
                    }}
                    className="mx-auto h-[32rem] w-full max-w-3xl rounded-full bg-gradient-to-tr from-primary/12 via-emerald-500/8 to-secondary/12 blur-[140px] transition-transform duration-150 ease-out"
                />
            </div>

            {/* Intro Header */}
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card/85 px-3.5 py-1.5 text-xs font-bold text-primary shadow-xs backdrop-blur-md">
                    <Sparkles className="size-3.5" />
                    <span>{copy.badge}</span>
                </div>

                <h2 className="mt-4 text-2xl font-black tracking-tight text-foreground sm:text-4xl">
                    {copy.titlePrefix}{' '}
                    <span className="bg-gradient-to-l from-primary via-emerald-400 to-secondary bg-clip-text text-transparent">
            {copy.titleHighlight}
          </span>
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {copy.subtitle}
                </p>
            </div>

            {/* Track Container */}
            <div
                ref={trackWrapperRef}
                className="relative mx-auto mt-10 max-w-6xl px-4 pt-12 pb-10 sm:mt-12 sm:px-6 sm:pt-28 sm:pb-12"
            >
                {/* Desktop Winding SVG Path (hidden on mobile to prevent overlapping text/cards) */}
                {pathData && (
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
                    >
                        <svg
                            width={svgSize.width}
                            height={svgSize.height}
                            viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
                            className="h-full w-full overflow-visible"
                        >
                            <defs>
                                <linearGradient
                                    id="coachino-winding-grad"
                                    x1="0%"
                                    y1="0%"
                                    x2="0%"
                                    y2="100%"
                                >
                                    <stop offset="0%" stopColor="var(--primary)" />
                                    <stop offset="50%" stopColor="var(--secondary)" />
                                    <stop offset="100%" stopColor="var(--primary)" />
                                </linearGradient>

                                <filter
                                    id="coachino-orb-glow"
                                    x="-100%"
                                    y="-100%"
                                    width="300%"
                                    height="300%"
                                >
                                    <feGaussianBlur stdDeviation="8" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            <path
                                d={pathData}
                                fill="none"
                                stroke="var(--border)"
                                strokeWidth="2"
                                strokeDasharray="6 6"
                                className="opacity-75"
                            />

                            <path
                                d={pathData}
                                fill="none"
                                stroke="url(#coachino-winding-grad)"
                                strokeWidth="10"
                                strokeLinecap="round"
                                opacity="0.22"
                                style={{
                                    strokeDasharray: totalLength,
                                    strokeDashoffset: dashOffset,
                                }}
                            />

                            <path
                                ref={svgPathRef}
                                d={pathData}
                                fill="none"
                                stroke="url(#coachino-winding-grad)"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                style={{
                                    strokeDasharray: totalLength,
                                    strokeDashoffset: dashOffset,
                                }}
                            />

                            {scrollProgress > 0.004 && (
                                <g
                                    transform={`translate(${headPos.x}, ${headPos.y})`}
                                    filter="url(#coachino-orb-glow)"
                                >
                                    <circle r="14" fill="var(--primary)" opacity="0.25" />
                                    <circle
                                        r="6"
                                        fill="var(--background)"
                                        stroke="var(--secondary)"
                                        strokeWidth="3"
                                    />
                                </g>
                            )}
                        </svg>
                    </div>
                )}

                {/* Mobile Clean Vertical Progress Rail */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-8 bottom-44 start-7 w-0.5 rounded-full bg-border/60 lg:hidden"
                >
                    <div
                        style={{ height: `${Math.min(100, scrollProgress * 115)}%` }}
                        className="w-full rounded-full bg-gradient-to-b from-primary via-secondary to-primary transition-[height] duration-75"
                    />
                </div>

                {/* Stations List */}
                <div className="relative z-10 space-y-20 sm:space-y-32 lg:space-y-52">
                    {copy.stations.map((station, idx) => {
                        const p = stationProgressList[idx] ?? 0;
                        const isActive = p > 0.45;
                        const isSecondary = station.accent === 'secondary';
                        const isLeftAligned = station.align === 'left';

                        return (
                            <div
                                key={station.id}
                                className={cn(
                                    'relative flex flex-col items-start gap-6 ps-9 sm:ps-12 lg:min-h-[52vh] lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:ps-0',
                                    isLeftAligned && 'lg:flex-row-reverse',
                                )}
                            >
                                {/* Text & Node Side */}
                                <div className="relative w-full lg:w-[46%]">
                                    {/* Node Badge (anchored to vertical rail on mobile, SVG curve on desktop) */}
                                    <div
                                        ref={(el) => {
                                            nodeRefs.current[idx] = el;
                                        }}
                                        className={cn(
                                            'mb-4 inline-flex size-10 items-center justify-center rounded-xl border-2 text-xs font-black transition-all duration-300 backdrop-blur-xl sm:size-12 sm:rounded-2xl sm:text-sm lg:mb-5 lg:size-13',
                                            'max-lg:absolute max-lg:top-0 max-lg:-start-10.5',
                                            isActive
                                                ? isSecondary
                                                    ? 'border-secondary bg-secondary text-secondary-foreground shadow-[0_0_24px_oklch(0.70_0.185_45_/_0.5)]'
                                                    : 'border-primary bg-primary text-primary-foreground shadow-[0_0_24px_oklch(0.68_0.175_160_/_0.5)]'
                                                : 'border-border bg-card text-muted-foreground',
                                        )}
                                    >
                                        {station.stepNumber}
                                    </div>

                                    {/* Content Block */}
                                    <div
                                        style={{
                                            opacity: 0.48 + p * 0.52,
                                        }}
                                        className="transition-opacity duration-200"
                                    >
                    <span
                        className={cn(
                            'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold sm:text-xs',
                            isActive
                                ? isSecondary
                                    ? 'border-secondary/35 bg-secondary/12 text-secondary'
                                    : 'border-primary/35 bg-primary/12 text-primary'
                                : 'border-border bg-card/80 text-muted-foreground',
                        )}
                    >
                      <Flame className="size-3.5" />
                        {station.badge}
                    </span>

                                        <h3 className="mt-3 text-lg font-black leading-snug tracking-tight text-foreground sm:text-2xl lg:mt-3.5 lg:text-3xl">
                                            {station.title}
                                        </h3>

                                        <p className="mt-2.5 text-xs leading-7 text-muted-foreground sm:text-sm lg:mt-3.5">
                                            {station.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-2 lg:mt-5">
                                            {station.highlights.map((item) => (
                                                <span
                                                    key={item}
                                                    className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card/80 px-2.5 py-1.5 text-[11px] font-semibold text-foreground backdrop-blur-md sm:px-3 sm:text-xs"
                                                >
                          <CheckCircle2
                              className={cn(
                                  'size-3.5 shrink-0',
                                  isSecondary ? 'text-secondary' : 'text-primary',
                              )}
                          />
                                                    {item}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Interactive Preview Card Side */}
                                <div
                                    style={{
                                        opacity: 0.55 + p * 0.45,
                                    }}
                                    className="w-full transition-opacity duration-200 lg:w-[46%]"
                                >
                                    <div
                                        className={cn(
                                            'relative overflow-hidden rounded-3xl border bg-card/90 p-4 shadow-xl backdrop-blur-xl transition-colors duration-300 sm:p-6 lg:rounded-[1.75rem] lg:p-7',
                                            isActive
                                                ? isSecondary
                                                    ? 'border-secondary/50 shadow-secondary/10'
                                                    : 'border-primary/50 shadow-primary/10'
                                                : 'border-border/75 shadow-black/5',
                                        )}
                                    >
                                        <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-muted sm:mb-5">
                                            <div
                                                style={{ width: `${Math.round(p * 100)}%` }}
                                                className={cn(
                                                    'h-full rounded-full transition-[width] duration-75',
                                                    isSecondary ? 'bg-secondary' : 'bg-primary',
                                                )}
                                            />
                                        </div>

                                        {idx === 0 && (
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-foreground sm:text-xs">
                            {copy.previews.station1.headerTitle}
                          </span>
                                                    <span className="shrink-0 rounded-lg bg-primary/12 px-2 py-0.5 text-[10px] font-bold text-primary sm:text-[11px]">
                            {copy.previews.station1.matchBadge}
                          </span>
                                                </div>

                                                <div className="flex items-center justify-between rounded-2xl border border-primary/30 bg-primary/8 p-3 sm:p-4">
                                                    <div className="flex items-center gap-2.5 sm:gap-3">
                                                        <div className="coachino-gradient flex size-10 shrink-0 items-center justify-center rounded-xl font-black text-primary-foreground sm:size-12">
                                                            <UserCheck className="size-4 sm:size-5" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-1">
                                                                <p className="truncate text-xs font-black text-foreground">
                                                                    {copy.previews.station1.coachRoleTitle}
                                                                </p>
                                                                <BadgeCheck className="size-4 shrink-0 text-primary" />
                                                            </div>
                                                            <p className="mt-0.5 truncate text-[10px] text-muted-foreground sm:text-[11px]">
                                                                {copy.previews.station1.coachRoleSubtitle}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-3 gap-1.5 pt-1 sm:gap-2">
                                                    {copy.previews.station1.goals.map((goal, gIdx) => (
                                                        <div
                                                            key={goal}
                                                            className={cn(
                                                                'flex items-center justify-center gap-1 rounded-xl border py-2 text-[10px] font-bold transition-all sm:py-2.5 sm:text-[11px]',
                                                                gIdx === 1 && isActive
                                                                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                                                    : 'border-border/75 bg-background/70 text-muted-foreground',
                                                            )}
                                                        >
                                                            <Target className="size-3 shrink-0" />
                                                            <span className="truncate">{goal}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {idx === 1 && (
                                            <div className="space-y-3.5">
                                                <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-foreground sm:text-xs">
                            {copy.previews.station2.headerTitle}
                          </span>
                                                    <span className="shrink-0 rounded-lg bg-secondary/15 px-2 py-0.5 text-[10px] font-bold text-secondary sm:text-[11px]">
                            {copy.previews.station2.caloriesBadge}
                          </span>
                                                </div>

                                                <div className="grid grid-cols-3 gap-2">
                                                    <div className="rounded-xl border border-border/75 bg-background/75 p-2.5 text-center sm:p-3">
                                                        <p className="text-[10px] text-muted-foreground">
                                                            {copy.previews.station2.macros.protein}
                                                        </p>
                                                        <p className="mt-1 text-xs font-black text-primary sm:text-sm">
                                                            {Math.round(110 + p * 60)}g
                                                        </p>
                                                    </div>
                                                    <div className="rounded-xl border border-border/75 bg-background/75 p-2.5 text-center sm:p-3">
                                                        <p className="text-[10px] text-muted-foreground">
                                                            {copy.previews.station2.macros.carbs}
                                                        </p>
                                                        <p className="mt-1 text-xs font-black text-secondary sm:text-sm">
                                                            {Math.round(180 + p * 85)}g
                                                        </p>
                                                    </div>
                                                    <div className="rounded-xl border border-border/75 bg-background/75 p-2.5 text-center sm:p-3">
                                                        <p className="text-[10px] text-muted-foreground">
                                                            {copy.previews.station2.macros.fat}
                                                        </p>
                                                        <p className="mt-1 text-xs font-black text-foreground sm:text-sm">
                                                            {Math.round(45 + p * 20)}g
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center justify-between gap-2 rounded-xl border border-secondary/30 bg-secondary/8 px-3 py-2.5 text-xs sm:px-3.5 sm:py-3">
                          <span className="flex min-w-0 items-center gap-2 font-bold text-foreground">
                            <Dumbbell className="size-4 shrink-0 text-secondary" />
                            <span className="truncate">
                              {copy.previews.station2.workoutTitle}
                            </span>
                          </span>
                                                    <span className="shrink-0 text-[10px] font-bold text-secondary sm:text-[11px]">
                            {copy.previews.station2.workoutStatus}
                          </span>
                                                </div>
                                            </div>
                                        )}

                                        {idx === 2 && (
                                            <div className="space-y-3.5">
                                                <div className="flex items-center justify-between gap-2">
                          <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold text-foreground sm:text-xs">
                            <LineChart className="size-4 shrink-0 text-primary" />
                            <span className="truncate">
                              {copy.previews.station3.headerTitle}
                            </span>
                          </span>
                                                    <span className="shrink-0 rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-500 sm:text-[11px]">
                            +{Math.round(p * 24)}٪ پیشرفت
                          </span>
                                                </div>

                                                <div className="flex h-24 items-end gap-2 rounded-2xl border border-border/75 bg-background/75 px-3.5 pt-4 pb-3 sm:h-28 sm:gap-2.5 sm:px-4">
                                                    {copy.previews.station3.chartValues.map(
                                                        (bar, bIdx) => (
                                                            <div
                                                                key={bIdx}
                                                                style={{
                                                                    height: `${Math.max(18, Math.round(bar * (0.35 + p * 0.65)))}%`,
                                                                }}
                                                                className={cn(
                                                                    'flex-1 rounded-t-lg transition-all duration-150',
                                                                    bIdx === 5
                                                                        ? 'bg-gradient-to-t from-primary to-secondary shadow-sm'
                                                                        : 'bg-primary/40',
                                                                )}
                                                            />
                                                        ),
                                                    )}
                                                </div>

                                                <div className="flex items-center justify-between gap-2 rounded-xl border border-border/75 bg-background/70 px-3 py-2 text-[11px] sm:px-3.5 sm:py-2.5 sm:text-xs">
                          <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                            <MessageSquareText className="size-3.5 shrink-0 text-primary" />
                            <span className="truncate">
                              {copy.previews.station3.coachFeedback}
                            </span>
                          </span>
                                                    <Award className="size-4 shrink-0 text-secondary" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Finale: Logo Medallion */}
                <div className="relative z-10 mt-24 flex flex-col items-center text-center sm:mt-36 lg:mt-48">
                    <div className="relative flex items-center justify-center">
                        <div
                            aria-hidden="true"
                            style={{
                                opacity: logoProgress * 0.85,
                            }}
                            className="pointer-events-none absolute size-36 rounded-full bg-gradient-to-tr from-primary/35 via-emerald-400/20 to-secondary/35 blur-2xl transition-opacity duration-200 sm:size-44"
                        />

                        <div
                            ref={logoOrbRef}
                            className={cn(
                                'relative flex size-24 items-center justify-center rounded-full border-2 bg-card/95 p-4.5 shadow-2xl backdrop-blur-xl transition-all duration-500 sm:size-28 sm:p-5 lg:size-32 lg:p-6',
                                isLogoEnergized
                                    ? 'border-primary shadow-[0_0_36px_oklch(0.68_0.175_160_/_0.35)]'
                                    : 'border-border/80',
                            )}
                        >
                            <img
                                src="/logos/coachino-icon-light.svg"
                                alt={copy.finale.brandName}
                                className="h-full w-full object-contain dark:hidden"
                            />
                            <img
                                src="/logos/coachino-icon-dark.svg"
                                alt={copy.finale.brandName}
                                className="hidden h-full w-full object-contain dark:block"
                            />
                        </div>
                    </div>

                    <div className="mt-7 max-w-lg px-2 sm:mt-8">
                        <h3 className="text-lg font-black leading-snug tracking-tight text-foreground sm:text-2xl">
                            {copy.finale.titlePrefix}{' '}
                            <span className="text-primary">{copy.finale.brandName}</span>{' '}
                            {copy.finale.titleSuffix}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {copy.finale.subtitle}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <Button
                                size="lg"
                                className="group h-11 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/25"
                                render={<Link href={copy.finale.ctaHref} />}
                            >
                                {copy.finale.ctaLabel}
                                <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}