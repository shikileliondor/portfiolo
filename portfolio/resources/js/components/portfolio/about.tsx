import { Reveal } from '@/components/portfolio/reveal';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { about, facts } from '@/data/portfolio';
import { sections } from '@/data/ui';
import { useLocale } from '@/lib/i18n';

export function About() {
    const { t } = useLocale();
    const [lead, ...rest] = about.paragraphs;

    return (
        <section
            id="a-propos"
            aria-labelledby="a-propos-title"
            className="px-5 py-20 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    index={3}
                    label={t(sections.about.label)}
                    title={t(about.title)}
                    titleId="a-propos-title"
                />

                <Reveal className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-ink-soft">
                    <p className="font-heading text-2xl leading-snug font-medium text-ink sm:text-3xl">
                        {t(lead)}
                    </p>
                    {rest.map((paragraph) => (
                        <p key={paragraph.fr}>{t(paragraph)}</p>
                    ))}
                </Reveal>

                <dl className="mx-auto mt-16 grid max-w-5xl grid-cols-2 overflow-hidden rounded-xl border border-line lg:grid-cols-3">
                    {facts.map((fact, factIndex) => (
                        <Reveal
                            key={fact.label.fr}
                            delay={factIndex * 0.08}
                            className="flex flex-col-reverse gap-2 border-line px-3 py-6 text-center odd:border-r sm:p-6 lg:border-r lg:last:border-r-0 max-lg:[&:nth-child(-n+2)]:border-b"
                        >
                            <dt className="text-sm text-ink-soft">
                                {t(fact.label)}
                            </dt>
                            <dd className="font-heading text-xl font-semibold text-brand sm:text-3xl">
                                {fact.value}
                            </dd>
                        </Reveal>
                    ))}
                </dl>
            </div>
        </section>
    );
}
