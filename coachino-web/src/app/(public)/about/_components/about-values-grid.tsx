import {HeartHandshake, ShieldCheck, Sparkles, Target,} from 'lucide-react';
import {ABOUT_PAGE_CONTENT, type AboutValueItem,} from '@/constants';
import {cn} from '@/lib/utils';

const VALUE_ICON_MAP: Record<AboutValueItem['iconName'], typeof ShieldCheck> = {
    ShieldCheck,
    Sparkles,
    Target,
    HeartHandshake,
};

export function AboutValuesGrid() {
    const {values} = ABOUT_PAGE_CONTENT;

    return (
        <section className="py-10 sm:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl text-start">
          <span
              className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
            {values.badge}
          </span>
                    <h2 className="mt-3 text-xl font-black text-foreground sm:text-2xl">
                        {values.title}
                    </h2>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {values.items.map((item) => {
                        const Icon = VALUE_ICON_MAP[item.iconName];
                        const isPrimary = item.accent === 'primary';

                        return (
                            <div
                                key={item.id}
                                className="rounded-3xl border border-border/75 bg-card/80 p-6 text-start transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
                            >
                <span
                    className={cn(
                        'flex size-11 items-center justify-center rounded-2xl',
                        isPrimary
                            ? 'bg-primary/14 text-primary'
                            : 'bg-secondary/14 text-secondary',
                    )}
                >
                  <Icon className="size-5"/>
                </span>

                                <h3 className="mt-4 text-sm font-black text-foreground">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}