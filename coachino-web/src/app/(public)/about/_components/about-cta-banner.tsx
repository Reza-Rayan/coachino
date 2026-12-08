import Link from 'next/link';
import {ArrowLeft, Dumbbell, Users} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {ABOUT_PAGE_CONTENT} from '@/constants';

export function AboutCtaBanner() {
    const {cta} = ABOUT_PAGE_CONTENT;

    return (
        <section className="pt-8 pb-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div
                    className="relative overflow-hidden rounded-[2.25rem] border border-primary/30 bg-gradient-to-bl from-card via-card/95 to-primary/[0.09] p-7 text-center shadow-2xl shadow-black/15 sm:p-12">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 start-1/2 size-80 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
                    />

                    <div className="relative z-10 mx-auto max-w-2xl">
            <span
                className="inline-flex items-center rounded-full border border-primary/30 bg-primary/12 px-3.5 py-1 text-xs font-bold text-primary">
              {cta.badge}
            </span>

                        <h2 className="mt-4 text-xl font-black text-foreground sm:text-3xl">
                            {cta.title}
                        </h2>

                        <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {cta.subtitle}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                            <Button
                                size="lg"
                                className="group h-11 rounded-2xl px-6 text-xs font-bold shadow-lg shadow-primary/20"
                                render={<Link href={cta.clientButton.href}/>}
                            >
                                <Users className="size-4"/>
                                <span>{cta.clientButton.label}</span>
                                <ArrowLeft
                                    className="size-4 transition-transform duration-200 group-hover:-translate-x-1"/>
                            </Button>

                            <Button
                                size="lg"
                                variant="secondary"
                                className="h-11 rounded-2xl px-6 text-xs font-bold"
                                render={<Link href={cta.coachButton.href}/>}
                            >
                                <Dumbbell className="size-4"/>
                                <span>{cta.coachButton.label}</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}