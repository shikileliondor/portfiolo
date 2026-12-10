import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { Reveal, SectionLabel } from '@/components/portfolio/primitives';
import { profile } from '@/data/portfolio';

function useCopy(resetAfter = 2000) {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) {
            return;
        }

        const timeout = window.setTimeout(() => setCopied(false), resetAfter);

        return () => window.clearTimeout(timeout);
    }, [copied, resetAfter]);

    const copy = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return { copied, copy };
}

function ContactLink({
    href,
    icon,
    label,
    detail,
    download,
}: {
    href: string;
    icon: ReactNode;
    label: string;
    detail: string;
    download?: string;
}) {
    const external = href.startsWith('http');

    return (
        <a
            href={href}
            download={download}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className="group flex items-center justify-between gap-4 bg-ink px-5 py-4 transition-colors hover:bg-panel"
        >
            <span className="flex items-center gap-3">
                <span className="text-white/50 transition-colors group-hover:text-acid">
                    {icon}
                </span>
                <span className="font-medium text-fg">{label}</span>
            </span>
            <span className="flex items-center gap-2 font-mono text-[11px] text-white/35">
                {detail}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
        </a>
    );
}

export function ContactSection() {
    const { copied, copy } = useCopy();

    return (
        <section
            id="contact"
            className="scroll-mt-16 border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32"
        >
            <div className="mx-auto max-w-6xl">
                <Reveal>
                    <SectionLabel index="04">contact</SectionLabel>
                    <p className="mt-8 font-mono text-sm text-white/40">
                        <span className="text-acid">❯</span>{' '}
                        ./travaillons-ensemble.sh
                    </p>
                    <h2 className="mt-3 text-[clamp(2.75rem,8vw,6rem)] leading-[0.92] font-bold tracking-[-0.045em] text-fg">
                        Travaillons
                        <br />
                        ensemble<span className="text-acid">.</span>
                    </h2>
                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/55">
                        Un projet web ou mobile en tête ? Écrivez-moi,
                        parlons-en.
                    </p>
                </Reveal>

                <Reveal
                    delay={0.1}
                    className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
                >
                    <div className="flex flex-col justify-between gap-6 rounded-xl border border-acid/25 bg-acid/[0.04] p-6 sm:p-8">
                        <p className="font-mono text-[11px] text-white/40">
                            e-mail
                        </p>
                        <a
                            href={`mailto:${profile.email}`}
                            className="text-2xl font-semibold tracking-[-0.02em] break-all text-fg transition hover:text-acid sm:text-3xl"
                        >
                            {profile.email}
                        </a>
                        <div className="flex flex-wrap gap-3">
                            <a
                                href={`mailto:${profile.email}`}
                                className="inline-flex items-center gap-2 rounded-lg bg-acid px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-white"
                            >
                                <Mail className="h-4 w-4" />
                                Envoyer un e-mail
                            </a>
                            <button
                                type="button"
                                onClick={() => void copy(profile.email)}
                                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 font-mono text-xs text-white/70 transition hover:border-white/40 hover:text-fg"
                            >
                                {copied ? (
                                    <Check className="h-4 w-4 text-acid" />
                                ) : (
                                    <Copy className="h-4 w-4" />
                                )}
                                {copied ? 'copié' : 'copier'}
                            </button>
                            <span aria-live="polite" className="sr-only">
                                {copied ? 'Adresse e-mail copiée' : ''}
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
                        <ContactLink
                            href={profile.linkedin}
                            icon={<FaLinkedinIn className="h-4 w-4" />}
                            label="LinkedIn"
                            detail="profil"
                        />
                        <ContactLink
                            href={profile.github}
                            icon={<SiGithub className="h-4 w-4" />}
                            label="GitHub"
                            detail="code"
                        />
                        <ContactLink
                            href={profile.cv.href}
                            download={profile.cv.filename}
                            icon={<Download className="h-4 w-4" />}
                            label="Télécharger mon CV"
                            detail="pdf"
                        />
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
