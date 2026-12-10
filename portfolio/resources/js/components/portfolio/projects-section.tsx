import { ArrowUpRight } from 'lucide-react';
import {
    Reveal,
    SectionLabel,
    Tag,
    WindowChrome,
} from '@/components/portfolio/primitives';
import { mobileProjects, webProjects } from '@/data/portfolio';
import type { MobileProject, WebProject } from '@/data/portfolio';

function SubHeading({ path, title }: { path: string; title: string }) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
                {title}
            </h3>
            <p className="font-mono text-xs text-white/35">{path}</p>
        </div>
    );
}

function MobileProjectCard({
    project,
    index,
}: {
    project: MobileProject;
    index: number;
}) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-panel transition-colors hover:border-acid/30">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 font-mono text-[11px]">
                <span className="text-white/45">{project.slug}.app</span>
                <span className="text-acid">0{index + 1}</span>
            </div>

            <div className="relative flex justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(92,245,154,0.12),transparent_65%)] px-6 pt-8">
                <div className="w-full max-w-[210px] translate-y-6 overflow-hidden rounded-t-[1.75rem] border-x-[6px] border-t-[6px] border-[#1b222b] shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:translate-y-2">
                    <img
                        src={project.image}
                        alt={`Interface mobile ${project.name}`}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[9/16] w-full object-cover object-top"
                    />
                </div>
            </div>

            <div className="flex flex-1 flex-col border-t border-white/10 p-6">
                <p className="font-mono text-[11px] text-acid">
                    {project.type}
                </p>
                <h4 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-fg">
                    {project.name}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-white/55">
                    {project.problem}
                </p>
                <p className="mt-4 font-mono text-[11px] text-white/35">
                    {project.role}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                        <Tag key={technology}>{technology}</Tag>
                    ))}
                </div>
                <a
                    href={project.image}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs text-white/60 transition hover:text-acid"
                >
                    Voir la capture
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
            </div>
        </article>
    );
}

function WebProjectCard({ project }: { project: WebProject }) {
    const linkProps = { target: '_blank', rel: 'noreferrer' } as const;

    return (
        <article className="group">
            <a
                href={project.url}
                {...linkProps}
                className="block"
                aria-label={`Ouvrir ${project.name}`}
            >
                <WindowChrome
                    title={project.domain}
                    className="transition-colors group-hover:border-acid/30"
                >
                    <div className="overflow-hidden bg-white">
                        <img
                            src={project.image}
                            alt={project.alt}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.02]"
                        />
                    </div>
                </WindowChrome>
            </a>

            <div className="flex items-start justify-between gap-4 pt-6">
                <div>
                    <p className="font-mono text-[11px] text-acid">
                        Application web
                    </p>
                    <h4 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-fg">
                        {project.name}
                    </h4>
                </div>
                <a
                    href={project.url}
                    {...linkProps}
                    aria-label={
                        project.external
                            ? `Visiter ${project.name}`
                            : `Voir la capture de ${project.name}`
                    }
                    className="rounded-lg border border-white/10 p-2.5 text-white/60 transition hover:border-acid hover:text-acid"
                >
                    <ArrowUpRight className="h-4 w-4" />
                </a>
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
                {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                    <Tag key={technology}>{technology}</Tag>
                ))}
            </div>
        </article>
    );
}

export function ProjectsSection() {
    return (
        <section
            id="projects"
            className="scroll-mt-16 border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32"
        >
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <SectionLabel index="02">projets</SectionLabel>
                    <h2 className="mt-5 max-w-2xl text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
                        Des applications conçues pour des usages réels.
                    </h2>
                </Reveal>

                <div className="mt-16">
                    <Reveal>
                        <SubHeading
                            path="./projets/mobile"
                            title="Réalisations mobiles"
                        />
                    </Reveal>
                    <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {mobileProjects.map((project, index) => (
                            <Reveal
                                key={project.slug}
                                delay={index * 0.08}
                                className="h-full"
                            >
                                <MobileProjectCard
                                    project={project}
                                    index={index}
                                />
                            </Reveal>
                        ))}
                    </div>
                </div>

                <div className="mt-24">
                    <Reveal>
                        <SubHeading
                            path="./projets/web"
                            title="Des expériences web utiles."
                        />
                    </Reveal>
                    <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-8">
                        {webProjects.map((project, index) => (
                            <Reveal key={project.name} delay={index * 0.08}>
                                <WebProjectCard project={project} />
                            </Reveal>
                        ))}
                    </div>
                </div>

                <p className="mt-20 border-t border-white/10 pt-6 font-mono text-xs leading-relaxed text-white/35">
                    <span className="text-white/20">// </span>
                    D’autres réalisations ne sont pas présentées ici afin de
                    respecter leur confidentialité.
                </p>
            </div>
        </section>
    );
}
