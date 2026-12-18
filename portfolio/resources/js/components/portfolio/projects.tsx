import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { PanInfo } from 'motion/react';
import { useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Reveal } from '@/components/portfolio/reveal';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { mobileProjects, projectsNote, webProjects } from '@/data/portfolio';
import type { MobileProject, WebProject } from '@/data/portfolio';
import { sections, ui } from '@/data/ui';
import type { Label } from '@/lib/i18n';
import { useLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const SWIPE_THRESHOLD = 70;

const slideVariants = {
    enter: (direction: number) => ({ opacity: 0, x: direction * 60 }),
    center: { opacity: 1, x: 0 },
    exit: (direction: number) => ({ opacity: 0, x: direction * -60 }),
};

const pad = (value: number) => String(value).padStart(2, '0');

const groups = [
    {
        id: 'projets-web',
        ...ui.projects.web,
        count: webProjects.length,
    },
    {
        id: 'projets-mobile',
        ...ui.projects.mobile,
        count: mobileProjects.length,
    },
] as const;

type Group = (typeof groups)[number];

function StackList({ stack }: { stack: Label[] }) {
    const { t } = useLocale();

    return (
        <ul className="flex flex-wrap gap-2" aria-label={t(ui.projects.stack)}>
            {stack.map((technology) => (
                <li
                    key={t(technology)}
                    className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-ink"
                >
                    {t(technology)}
                </li>
            ))}
        </ul>
    );
}

function GroupHeader({ group }: { group: Group }) {
    const { t } = useLocale();

    return (
        <Reveal className="mb-8 flex items-end justify-between gap-4 border-b border-line pb-4">
            <div>
                <p className="font-mono text-xs text-brand">{`/ ${group.tag}`}</p>
                <h3
                    id={`${group.id}-title`}
                    className="mt-1 font-heading text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                    {t(group.title)}
                </h3>
            </div>
            <p className="shrink-0 font-mono text-sm text-ink-soft">
                <span className="text-brand">{pad(group.count)}</span>{' '}
                {t(group.unit)}
            </p>
        </Reveal>
    );
}

/* ---------- Web: browser frames in a carousel ---------- */

function BrowserFrame({ project }: { project: WebProject }) {
    const { t, pick } = useLocale();
    const preview = pick(ui.projects.preview)(t(project.name));

    return (
        <div className="w-full max-w-lg overflow-hidden rounded-lg border border-line bg-white shadow-[0_30px_60px_-25px_rgba(23,18,18,0.35)]">
            <div className="flex h-8 items-center gap-1.5 border-b border-line px-3">
                <span className="size-2 rounded-full bg-brand" />
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="mx-auto truncate rounded-full bg-brand-soft px-4 py-0.5 font-mono text-[10px] text-ink-soft">
                    {project.domain}
                </span>
            </div>
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.imageAlt ? t(project.imageAlt) : preview}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={cn(
                        'w-full object-top',
                        project.fullImage
                            ? 'h-auto'
                            : 'aspect-16/10 object-cover',
                    )}
                />
            ) : (
                <div
                    role="img"
                    aria-label={preview}
                    className="relative flex aspect-16/10 w-full flex-col items-center justify-center gap-2 overflow-hidden bg-ink text-white"
                >
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1.4px)] bg-size-[22px_22px]"
                    />
                    <span className="relative font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                        {t(project.name)}
                        <span className="text-brand">.</span>
                    </span>
                    <span className="relative font-mono text-xs text-white/70">
                        {project.domain}
                    </span>
                </div>
            )}
        </div>
    );
}

function WebCarousel({ projects }: { projects: WebProject[] }) {
    const { t, pick } = useLocale();
    const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
    const total = projects.length;
    const project = projects[index];

    const paginate = (step: number) =>
        setSlide(([current]) => [(current + step + total) % total, step]);

    const goTo = (target: number) =>
        setSlide(([current]) => [target, target > current ? 1 : -1]);

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            paginate(1);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            paginate(-1);
        }
    };

    const onDragEnd = (_event: unknown, info: PanInfo) => {
        if (info.offset.x < -SWIPE_THRESHOLD) {
            paginate(1);
        } else if (info.offset.x > SWIPE_THRESHOLD) {
            paginate(-1);
        }
    };

    return (
        <div
            role="region"
            aria-roledescription={t(ui.projects.carousel)}
            aria-label={t(ui.projects.carouselLabel)}
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="rounded-2xl outline-offset-8"
        >
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                    <motion.article
                        key={project.domain}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        role="group"
                        aria-roledescription={t(ui.projects.slide)}
                        aria-label={pick(ui.projects.slideLabel)(
                            index + 1,
                            total,
                            t(project.name),
                        )}
                        className="grid lg:grid-cols-[1.1fr_0.9fr]"
                    >
                        <motion.div
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.25}
                            onDragEnd={onDragEnd}
                            className="relative flex h-85 cursor-grab items-center justify-center overflow-hidden bg-brand-soft p-6 active:cursor-grabbing sm:h-110 sm:p-10"
                        >
                            <div
                                aria-hidden="true"
                                className="dot-grid pointer-events-none absolute inset-0"
                            />
                            <div className="relative flex h-full w-full items-center justify-center">
                                <BrowserFrame project={project} />
                            </div>
                        </motion.div>

                        <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
                            <p className="w-fit rounded-lg bg-brand-soft px-3 py-1 font-mono text-xs leading-relaxed text-brand">
                                {t(project.category)}
                            </p>
                            <h4 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                                {t(project.name)}
                            </h4>
                            <p className="leading-relaxed text-ink-soft">
                                {t(project.description)}
                            </p>
                            <StackList stack={project.stack} />
                            {project.url && (
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group relative inline-flex w-fit items-center gap-2 border-b-2 border-brand pb-0.5 font-medium text-ink transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 hover:text-brand"
                                >
                                    {t(ui.projects.visit)}
                                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            )}
                        </div>
                    </motion.article>
                </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => paginate(-1)}
                        aria-label={t(ui.projects.previous)}
                        className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                        <ArrowLeft className="size-4" />
                    </button>
                    <button
                        type="button"
                        onClick={() => paginate(1)}
                        aria-label={t(ui.projects.next)}
                        className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                        <ArrowRight className="size-4" />
                    </button>
                </div>

                <div className="hidden items-center gap-2 sm:flex">
                    {projects.map((item, itemIndex) => (
                        <button
                            key={item.domain}
                            type="button"
                            onClick={() => goTo(itemIndex)}
                            aria-label={pick(ui.projects.show)(t(item.name))}
                            aria-current={
                                itemIndex === index ? 'true' : undefined
                            }
                            className={cn(
                                'h-2 rounded-full transition-all duration-300',
                                itemIndex === index
                                    ? 'w-8 bg-brand'
                                    : 'w-2 bg-ink/15 hover:bg-ink/30',
                            )}
                        />
                    ))}
                </div>

                <p
                    className="font-mono text-sm text-ink-soft"
                    aria-live="polite"
                >
                    <span className="text-brand">{pad(index + 1)}</span>
                    {` / ${pad(total)}`}
                </p>
            </div>
        </div>
    );
}

/* ---------- Mobile: phone frames side by side ---------- */

function MobileCard({ project }: { project: MobileProject }) {
    const { t } = useLocale();

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:border-brand/40 hover:shadow-[0_24px_60px_-35px_rgba(215,25,33,0.5)]">
            <div className="relative flex h-96 items-end justify-center overflow-hidden bg-brand-soft px-6 pt-8 sm:h-105">
                <div
                    aria-hidden="true"
                    className="dot-grid pointer-events-none absolute inset-0"
                />
                <div className="relative aspect-18/39 h-full translate-y-6 overflow-hidden rounded-t-[1.75rem] border-[6px] border-b-0 border-ink bg-ink shadow-[0_30px_60px_-25px_rgba(23,18,18,0.55)] transition-transform duration-500 group-hover:translate-y-2">
                    <img
                        src={project.image}
                        alt={t(project.imageAlt)}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-top"
                    />
                </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 border-t border-line p-6">
                <p className="w-fit rounded-lg bg-brand-soft px-3 py-1 font-mono text-xs leading-relaxed text-brand">
                    {t(project.category)}
                </p>
                <h4 className="font-heading text-2xl font-semibold tracking-tight">
                    {t(project.name)}
                </h4>
                <p className="flex-1 leading-relaxed text-ink-soft">
                    {t(project.description)}
                </p>
                <StackList stack={project.stack} />
            </div>
        </article>
    );
}

function MobileShowcase({ projects }: { projects: MobileProject[] }) {
    const { t } = useLocale();

    // One reveal for the whole row: per-card reveals left the off-screen
    // cards invisible on phones, so nothing hinted that the row scrolls.
    return (
        <Reveal>
            <ul className="-mx-5 flex snap-x snap-mandatory scrollbar-none gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
                {projects.map((project) => (
                    <li
                        key={project.image}
                        className="w-[82%] shrink-0 snap-center sm:w-[60%] md:w-auto"
                    >
                        <MobileCard project={project} />
                    </li>
                ))}
            </ul>
            <p
                aria-hidden="true"
                className="mt-2 text-center font-mono text-xs text-ink-soft md:hidden"
            >
                {t(ui.projects.swipe)}
            </p>
        </Reveal>
    );
}

/* ---------- Section ---------- */

function GroupBlock({
    group,
    children,
}: {
    group: Group;
    children: ReactNode;
}) {
    return (
        <div id={group.id} role="group" aria-labelledby={`${group.id}-title`}>
            <GroupHeader group={group} />
            {children}
        </div>
    );
}

export function Projects() {
    const { t } = useLocale();
    const [web, mobile] = groups;

    return (
        <section
            id="projets"
            aria-labelledby="projets-title"
            className="px-5 py-20 md:py-28"
        >
            <div className="mx-auto max-w-6xl">
                <SectionHeading
                    index={1}
                    label={t(sections.projects.label)}
                    title={t(sections.projects.title)}
                    titleId="projets-title"
                />

                <Reveal className="-mt-4 mb-14 flex justify-center">
                    <nav
                        aria-label={t(ui.projects.types)}
                        className="inline-flex gap-1 rounded-full border border-line bg-white p-1"
                    >
                        {groups.map((group) => (
                            <a
                                key={group.id}
                                href={`#${group.id}`}
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-brand hover:text-white"
                            >
                                {group.tag}
                                <span className="font-mono text-xs">
                                    {pad(group.count)}
                                </span>
                            </a>
                        ))}
                    </nav>
                </Reveal>

                <div className="space-y-20 md:space-y-28">
                    <GroupBlock group={web}>
                        <Reveal>
                            <WebCarousel projects={webProjects} />
                        </Reveal>
                    </GroupBlock>

                    <GroupBlock group={mobile}>
                        <MobileShowcase projects={mobileProjects} />
                    </GroupBlock>
                </div>

                <p className="mt-12 text-center text-sm text-ink-soft">
                    {t(projectsNote)}
                </p>
            </div>
        </section>
    );
}
