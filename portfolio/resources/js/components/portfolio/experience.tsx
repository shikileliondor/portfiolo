import { Reveal } from '@/components/portfolio/reveal';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { education, experience, interests, languages } from '@/data/portfolio';
import type { TimelineItem } from '@/data/portfolio';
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
    return (
        <ol
            aria-labelledby={labelledBy}
            className="ml-1.5 border-l-2 border-line"
        >
            {items.map((item, index) => (
                <li key={item.title} className="relative pb-10 pl-8 last:pb-0">
                    <Reveal delay={index * 0.08}>
                        <span
                            aria-hidden="true"
                            className={cn(
                                'absolute top-1 -left-1.75 size-3 rounded-full border-2 border-brand',
                                item.badge === 'En poste'
                                    ? 'bg-brand'
                                    : 'bg-white',
                            )}
                        />
                        {(item.period ?? item.badge) && (
                            <div className="flex flex-wrap items-center gap-2">
                                {item.period && (
                                    <p className="font-mono text-xs text-brand">
                                        {item.period}
                                    </p>
                                )}
                                {item.badge && (
                                    <span className="rounded-full bg-brand px-2 py-0.5 font-mono text-[10px] tracking-wider text-white uppercase">
                                        {item.badge}
                                    </span>
                                )}
                            </div>
                        )}
                        <h4 className="mt-2 font-heading text-xl font-semibold tracking-tight">
                            {item.title}
                        </h4>
                        <p className="mt-1 text-sm text-ink-soft">
                            {item.place}
                        </p>
                        {item.details && (
                            <ul className="mt-4 space-y-2 leading-relaxed text-ink-soft">
                                {item.details.map((detail) => (
                                    <li key={detail} className="flex gap-3">
                                        <span
                                            aria-hidden="true"
                                            className="mt-3 h-px w-3 shrink-0 bg-brand"
                                        />
                                        {detail}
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
    return (
        <section
            id="parcours"
            aria-labelledby="parcours-title"
            className="border-y border-line bg-brand-soft/40 px-5 py-20 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    index={4}
                    label="Parcours"
                    title="Expérience & formation"
                    titleId="parcours-title"
                />

                <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
                    <div>
                        <ColumnTitle
                            tag="Expérience"
                            title="Expérience professionnelle"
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
                                tag="Formation"
                                title="Diplômes & certification"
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
                                    Langues
                                </h3>
                                <dl className="mt-4 space-y-3">
                                    {languages.map((language) => (
                                        <div key={language.name}>
                                            <dt className="font-medium">
                                                {language.name}
                                            </dt>
                                            <dd className="text-sm text-ink-soft">
                                                {language.level}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                            <div className="rounded-xl border border-line bg-white p-6">
                                <h3 className="font-heading text-lg font-semibold">
                                    Centres d’intérêt
                                </h3>
                                <ul className="mt-4 flex flex-wrap gap-2">
                                    {interests.map((interest) => (
                                        <li
                                            key={interest}
                                            className="rounded-md border border-line px-3 py-1.5 text-sm"
                                        >
                                            {interest}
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
