import {CheckCircle2, Dumbbell, UserCheck} from 'lucide-react';
import {ABOUT_PAGE_CONTENT} from '@/constants';
import {cn} from '@/lib/utils';

export function AboutStorySection() {
    const {story} = ABOUT_PAGE_CONTENT;

    return (
        <section className="py-10 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-[2rem] border border-border/75 bg-card/75 p-6 backdrop-blur-xl sm:p-10">
                    <div className="max-w-3xl text-start">
            <span
                className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-[11px] font-bold text-secondary">
              {story.badge}
            </span>

                        <h2 className="mt-3 text-xl font-black text-foreground sm:text-2xl">
                            {story.title}
                        </h2>

                        <div className="mt-4 space-y-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {story.paragraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                        {story.pillars.map((pillar, index) => {
                            const isCoachPillar = index === 0;
                            const Icon = isCoachPillar ? Dumbbell : UserCheck;

                            return (
                                <div
                                    key={pillar.badge}
                                    className={cn(
                                        'rounded-3xl border p-6 text-start transition-colors',
                                        isCoachPillar
                                            ? 'border-primary/30 bg-gradient-to-bl from-primary/[0.06] to-background/80'
                                            : 'border-secondary/30 bg-gradient-to-bl from-secondary/[0.06] to-background/80',
                                    )}
                                >
                                    <div className="flex items-center gap-2.5">
                    <span
                        className={cn(
                            'flex size-10 items-center justify-center rounded-xl',
                            isCoachPillar
                                ? 'bg-primary/15 text-primary'
                                : 'bg-secondary/15 text-secondary',
                        )}
                    >
                      <Icon className="size-5"/>
                    </span>
                                        <div>
                      <span
                          className={cn(
                              'text-[11px] font-bold',
                              isCoachPillar ? 'text-primary' : 'text-secondary',
                          )}
                      >
                        {pillar.badge}
                      </span>
                                            <h3 className="text-base font-black text-foreground">
                                                {pillar.title}
                                            </h3>
                                        </div>
                                    </div>

                                    <ul className="mt-5 space-y-3">
                                        {pillar.points.map((point, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-xs font-medium text-foreground/90"
                                            >
                                                <CheckCircle2
                                                    className={cn(
                                                        'mt-0.5 size-4 shrink-0',
                                                        isCoachPillar ? 'text-primary' : 'text-secondary',
                                                    )}
                                                />
                                                <span className="leading-relaxed">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}