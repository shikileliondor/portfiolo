import { Reveal } from '@/components/portfolio/reveal';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { education, experience, interests, languages } from '@/data/portfolio';
import type { TimelineItem } from '@/data/portfolio';
import { sections, ui } from '@/data/ui';
import { useLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

function ColumnTitle({
    tag,
    title,
    id,
}: {
    tag: string;
    title: string;
    id: string;
}) {
    return (
        <div className="mb-8 border-b border-line pb-4">
            <p className="font-mono text-xs text-brand">{`/ ${tag}`}</p>
            <h3
                id={id}
                className="mt-1 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            >
                {title}
            </h3>
        </div>
    );
}

function Timeline({
    items,
    labelledBy,
}: {
    items: TimelineItem[];
    labelledBy: string;
}) {
    const { t } = useLocale();

    return (
        <ol
            aria-labelledby={labelledBy}
            className="ml-1.5 border-l-2 border-line"
        >
            {items.map((item, index) => (
                <li
                    key={item.title.fr}
                    className="relative pb-10 pl-8 last:pb-0"
                >
                    <Reveal delay={index * 0.08}>
                        <span
                            aria-hidden="true"
                            className={cn(
                                'absolute top-1 -left-1.75 size-3 rounded-full border-2 border-brand',
                                item.current ? 'bg-brand' : 'bg-white',
                            )}
                        />
                        {(item.period ?? item.badge) && (
                            <div className="flex flex-wrap items-center gap-2">
                                {item.period && (
                                    <p className="font-mono text-xs text-brand">
                                        {t(item.period)}
                                    </p>
                                )}
                                {item.badge && (
                                    <span className="rounded-full bg-brand px-2 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
                                        {t(item.badge)}
                                    </span>
                                )}
                            </div>
                        )}
                        <h4 className="mt-2 font-heading text-xl font-semibold tracking-tight">
                            {t(item.title)}
                        </h4>
                        <p className="mt-1 text-sm text-ink-soft">
                            {t(item.place)}
                        </p>
                        {item.details && (
                            <ul className="mt-4 space-y-2 leading-relaxed text-ink-soft">
                                {item.details.map((detail) => (
                                    <li key={detail.fr} className="flex gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="mt-3 h-px w-3 shrink-0 bg-brand"
                                        />
                                        {t(detail)}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Reveal>
                </li>
            ))}
        </ol>
    );
}

export function Experience() {
    const { t } = useLocale();

    return (
        <section
            id="parcours"
            aria-labelledby="parcours-title"
            className="border-y border-line bg-brand-soft/40 px-5 py-20 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    index={4}
                    label={t(sections.experience.label)}
                    title={t(sections.experience.title)}
                    titleId="parcours-title"
                />

                <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
                    <div>
                        <ColumnTitle
                            tag={t(ui.experience.work.tag)}
                            title={t(ui.experience.work.title)}
                            id="parcours-experience"
                        />
                        <Timeline
                            items={experience}
                            labelledBy="parcours-experience"
                        />
                    </div>

                    <div className="space-y-12">
                        <div>
                            <ColumnTitle
                                tag={t(ui.experience.education.tag)}
                                title={t(ui.experience.education.title)}
                                id="parcours-formation"
                            />
                            <Timeline
                                items={education}
                                labelledBy="parcours-formation"
                            />
                        </div>

                        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                            <div className="rounded-xl border border-line bg-white p-6">
                                <h3 className="font-heading text-lg font-semibold">
                                    {t(ui.experience.languages)}
                                </h3>
                                <dl className="mt-4 space-y-3">
                                    {languages.map((language) => (
                                        <div key={language.name.fr}>
                                            <dt className="font-medium">
                                                {t(language.name)}
                                            </dt>
                                            <dd className="text-sm text-ink-soft">
                                                {t(language.level)}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                            <div className="rounded-xl border border-line bg-white p-6">
                                <h3 className="font-heading text-lg font-semibold">
                                    {t(ui.experience.interests)}
                                </h3>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {interests.map((interest) => (
                                        <li
                                            key={interest.fr}
                                            className="rounded-md border border-line px-3 py-1.5 text-sm"
                                        >
                                            {t(interest)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
