import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionLabel, Tag } from '@/components/portfolio/primitives';
import { about, profile } from '@/data/portfolio';

export function AboutSection() {
    return (
        <section
            id="about"
            className="scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32"
        >
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                <Reveal>
                    <SectionLabel index="01">à propos</SectionLabel>
                    <h2 className="mt-5 max-w-md text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
                        {about.title}
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <div className="space-y-5 text-lg leading-relaxed text-white/60 sm:text-xl">
                        {about.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>

                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-white/10 bg-panel p-6">
                            <p className="font-mono text-[11px] text-white/35">
                                méthode()
                            </p>
                            <ol className="mt-4 space-y-2.5">
                                {about.method.steps.map((step, index) => (
                                    <li
                                        key={step}
                                        className="flex items-baseline gap-3 text-lg font-medium text-fg"
                                    >
                                        <span className="font-mono text-xs text-acid">
                                            0{index + 1}
                                        </span>
                                        {step}
                                    </li>
                                ))}
                            </ol>
                            <p className="mt-4 text-sm text-white/45">
                                {about.method.note}
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-panel p-6">
                            <p className="font-mono text-[11px] text-white/35">
                                compétences[]
                            </p>
                            <p className="mt-4 text-lg font-medium text-fg">
                                {about.skills.main.join(' · ')}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {about.skills.more.map((skill) => (
                                    <Tag key={skill}>{skill}</Tag>
                                ))}
                            </div>
                        </div>
                    </div>

                    <a
                        href={`mailto:${profile.email}`}
                        className="group mt-10 inline-flex items-center gap-2 font-mono text-sm text-acid"
                    >
                        <span className="border-b border-acid/40 pb-0.5 transition group-hover:border-acid">
                            Travaillons ensemble
                        </span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
