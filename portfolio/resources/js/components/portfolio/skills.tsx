import { Reveal } from '@/components/portfolio/reveal';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { skillGroups } from '@/data/portfolio';
import { sections } from '@/data/ui';
import { useLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function Skills() {
    const { t } = useLocale();

    return (
        <section
            id="competences"
            aria-labelledby="competences-title"
            className="border-y border-line bg-brand-soft/40 px-5 py-20 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    index={2}
                    label={t(sections.skills.label)}
                    title={t(sections.skills.title)}
                    titleId="competences-title"
                />

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {skillGroups.map((group, groupIndex) => (
                        <li
                            key={group.label.fr}
                            className={cn(
                                group.wide && 'sm:col-span-2 lg:col-span-3',
                            )}
                        >
                            <Reveal
                                delay={groupIndex * 0.06}
                                className={cn(
                                    'group h-full rounded-xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_50px_-30px_rgba(215,25,33,0.45)]',
                                    group.wide &&
                                        'lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12',
                                )}
                            >
                                <div>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <h3 className="font-heading text-xl font-semibold">
                                            {t(group.label)}
                                        </h3>
                                        <span className="font-mono text-xs text-brand">
                                            {String(groupIndex + 1).padStart(
                                                2,
                                                '0',
                                            )}
                                        </span>
                                    </div>
                                    <span
                                        aria-hidden="true"
                                        className="mt-3 block h-px w-full bg-line transition-colors duration-300 group-hover:bg-brand/40"
                                    />
                                    {group.note && (
                                        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                                            {t(group.note)}
                                        </p>
                                    )}
                                </div>
                                <ul
                                    className={cn(
                                        'mt-5 flex flex-wrap gap-2',
                                        group.wide && 'lg:mt-0',
                                    )}
                                >
                                    {group.items.map((item) => (
                                        <li
                                            key={t(item)}
                                            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm text-ink transition-colors hover:border-brand hover:text-brand"
                                        >
                                            {t(item)}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
