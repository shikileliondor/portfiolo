import { ArrowUpRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Fragment, useEffect, useState } from 'react';
import { WindowChrome } from '@/components/portfolio/primitives';
import { about, keywords, profile } from '@/data/portfolio';

function useTypewriter(text: string, speed = 55, startDelay = 500) {
    const reduceMotion = useReducedMotion();
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (reduceMotion || count >= text.length) {
            return;
        }

        const timeout = window.setTimeout(
            () => setCount((value) => value + 1),
            count === 0 ? startDelay : speed,
        );

        return () => window.clearTimeout(timeout);
    }, [count, reduceMotion, speed, startDelay, text.length]);

    return reduceMotion ? text : text.slice(0, count);
}

type JsonValue = string | boolean | string[];

const profileJson: [string, JsonValue][] = [
    ['nom', `${profile.firstName} ${profile.lastName}`],
    ['rôle', profile.role],
    ['basé_à', profile.location],
    ['spécialité', profile.speciality],
    ['stack', about.skills.main],
    ['méthode', about.method.steps.join(' · ')],
    ['disponible', true],
];

function JsonToken({ value }: { value: JsonValue }) {
    if (typeof value === 'boolean') {
        return <span className="text-amber">{String(value)}</span>;
    }

    if (Array.isArray(value)) {
        return (
            <>
                <span className="text-white/40">[</span>
                {value.map((item, index) => (
                    <Fragment key={item}>
                        <span className="text-acid">"{item}"</span>
                        {index < value.length - 1 && (
                            <span className="text-white/40">, </span>
                        )}
                    </Fragment>
                ))}
                <span className="text-white/40">]</span>
            </>
        );
    }

    return <span className="text-acid">"{value}"</span>;
}

function ProfileTerminal() {
    return (
        <WindowChrome title="profile.json — zsh">
            <pre className="overflow-x-auto p-5 font-mono text-[12px] leading-6 text-fg sm:p-6 sm:text-[13px]">
                <span className="text-acid">❯</span> cat profile.json
                {'\n'}
                <span className="text-white/40">{'{'}</span>
                {profileJson.map(([key, value], index) => (
                    <Fragment key={key}>
                        {'\n  '}
                        <span className="text-cyan">"{key}"</span>
                        <span className="text-white/40">: </span>
                        <JsonToken value={value} />
                        {index < profileJson.length - 1 && (
                            <span className="text-white/40">,</span>
                        )}
                    </Fragment>
                ))}
                {'\n'}
                <span className="text-white/40">{'}'}</span>
                {'\n'}
                <span className="text-acid">❯</span>{' '}
                <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-acid" />
            </pre>
        </WindowChrome>
    );
}

export function Hero() {
    const typedRole = useTypewriter(profile.role);

    return (
        <section
            id="top"
            className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36"
        >
            <div
                aria-hidden
                className="bg-grid pointer-events-none absolute inset-0"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-acid/[0.07] blur-[120px]"
            />

            <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <p className="inline-flex items-center gap-2 rounded-full border border-acid/25 bg-acid/[0.06] px-3 py-1.5 font-mono text-[11px] text-acid">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
                        </span>
                        Disponible pour de nouveaux projets
                    </p>

                    <p className="mt-8 font-mono text-sm text-white/40">
                        <span className="text-acid">~/abidjan</span> $ whoami
                    </p>

                    <h1 className="mt-3 text-[clamp(3rem,9vw,6.75rem)] leading-[0.88] font-bold tracking-[-0.045em] text-fg">
                        {profile.firstName}
                        <br />
                        {profile.lastName}
                        <span className="text-acid">.</span>
                    </h1>

                    <p className="mt-6 font-mono text-base text-cyan sm:text-lg">
                        <span className="text-white/30">&gt; </span>
                        <span className="sr-only">{profile.role}</span>
                        <span aria-hidden>{typedRole}</span>
                        <span
                            aria-hidden
                            className="cursor-blink ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-cyan"
                        />
                    </p>

                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/60">
                        {profile.tagline}
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3">
                        <a
                            href="#projects"
                            className="group inline-flex items-center gap-2 rounded-lg bg-acid px-5 py-3 text-sm font-semibold text-ink transition hover:bg-white"
                        >
                            Voir mes projets
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <a
                            href={`mailto:${profile.email}`}
                            className="inline-flex items-center rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-fg transition hover:border-white/40 hover:bg-white/5"
                        >
                            Me contacter
                        </a>
                        <a
                            href={profile.cv.href}
                            download={profile.cv.filename}
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-3 font-mono text-xs text-white/60 transition hover:text-acid"
                        >
                            <Download className="h-4 w-4" />
                            cv.pdf
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <ProfileTerminal />
                </motion.div>
            </div>

            <div className="relative mx-auto mt-20 max-w-6xl px-5 sm:mt-24 sm:px-8">
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 font-mono text-xs sm:grid-cols-4">
                    {[
                        ['Basé à', profile.location],
                        ['Spécialité', profile.speciality],
                        ['Projets', profile.period],
                        ['Statut', 'Disponible'],
                    ].map(([label, value]) => (
                        <div key={label} className="bg-ink px-4 py-3.5">
                            <dt className="text-white/35">{label}</dt>
                            <dd className="mt-1 text-fg">{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>

            <div
                aria-hidden
                className="relative mt-16 overflow-hidden border-y border-white/10 py-4"
            >
                <div className="marquee flex w-max">
                    {[0, 1].map((copy) => (
                        <div key={copy} className="flex shrink-0 items-center">
                            {keywords.map((word) => (
                                <span
                                    key={`${copy}-${word}`}
                                    className="flex items-center gap-6 pr-6 font-mono text-xs tracking-[0.2em] text-white/35 uppercase"
                                >
                                    {word}
                                    <span className="text-acid">/</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
