import { ArrowDown, Download, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '@/data/portfolio';
import { ui } from '@/data/ui';
import { useLocale } from '@/lib/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

/** Small red L-shaped marks on the corners of the hero card. */
function CornerMarks() {
    const base = 'pointer-events-none absolute size-4 border-brand';

    return (
        <>
            <span
                aria-hidden="true"
                className={`${base} -top-px -left-px border-t-2 border-l-2`}
            />
            <span
                aria-hidden="true"
                className={`${base} -top-px -right-px border-t-2 border-r-2`}
            />
            <span
                aria-hidden="true"
                className={`${base} -bottom-px -left-px border-b-2 border-l-2`}
            />
            <span
                aria-hidden="true"
                className={`${base} -right-px -bottom-px border-r-2 border-b-2`}
            />
        </>
    );
}

type HeroProps = {
    /** False while the loading screen is up: the entrance waits for it. */
    ready?: boolean;
};

export function Hero({ ready = true }: HeroProps) {
    const { t } = useLocale();

    return (
        <section
            id="accueil"
            aria-label={t(ui.hero.label)}
            className="relative flex min-h-dvh flex-col items-center px-5 pt-28 pb-8 md:pt-36"
        >
            <div
                aria-hidden="true"
                className="dot-grid pointer-events-none absolute inset-0"
            />

            <div className="relative flex w-full flex-1 flex-col items-center justify-center gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.8, ease }}
                    className="relative w-full max-w-2xl rounded-sm border border-line bg-white/75 p-5 text-center shadow-[0_30px_80px_-40px_rgba(215,25,33,0.35)] backdrop-blur-sm sm:p-10"
                >
                    <CornerMarks />

                    <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-ink-soft sm:px-3 sm:text-xs">
                        <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
                            <span className="relative inline-flex size-2 rounded-full bg-brand" />
                        </span>
                        {t(profile.availability)}
                    </p>

                    <h1 className="mt-6 font-heading text-[clamp(2.5rem,9vw,4.75rem)] leading-[1.02] font-bold tracking-tight">
                        {profile.firstName}{' '}
                        <span className="text-gradient">
                            {profile.lastName}
                        </span>
                    </h1>

                    <p className="mt-3 text-xl font-light tracking-wide text-ink-soft sm:text-2xl">
                        {t(profile.role.lead)}{' '}
                        <span className="font-medium whitespace-nowrap text-ink">
                            {profile.role.highlight}
                        </span>
                    </p>

                    <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                        {t(profile.intro)}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.7, delay: 0.25, ease }}
                    className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
                >
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-deep"
                    >
                        <Mail className="size-4" />
                        {t(ui.hero.contact)}
                    </a>
                    <a
                        href={profile.cv.href}
                        download={profile.cv.fileName}
                        hrefLang="fr"
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/15 bg-white px-6 py-3 font-medium transition hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                    >
                        <Download className="size-4" />
                        {t(ui.downloadCv)}
                    </a>
                </motion.div>
            </div>

            <motion.a
                href="#projets"
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : undefined}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="relative mt-10 flex flex-col items-center gap-2 font-mono text-xs tracking-[0.3em] text-ink-soft transition-colors hover:text-brand"
            >
                {ui.hero.scroll}
                <ArrowDown className="size-4 animate-bounce" />
            </motion.a>
        </section>
    );
}
