import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';
import { Reveal } from '@/components/portfolio/reveal';
import { SectionHeading } from '@/components/portfolio/section-heading';
import { contact, profile, socials } from '@/data/portfolio';
import { sections, ui } from '@/data/ui';
import type { Label } from '@/lib/i18n';
import { useLocale } from '@/lib/i18n';

type ContactItem = {
    label: Label;
    value: string;
    icon: ReactNode;
    href?: string;
};

const items: ContactItem[] = [
    {
        label: ui.contact.email,
        value: profile.email,
        icon: <Mail className="size-5" />,
        href: `mailto:${profile.email}`,
    },
    {
        label: 'LinkedIn',
        value: 'Yann-Morel Effobi',
        icon: <FaLinkedinIn className="size-5" />,
        href: socials.linkedin,
    },
    {
        label: 'GitHub',
        value: 'shikileliondor',
        icon: <SiGithub className="size-5" />,
        href: socials.github,
    },
    {
        label: ui.contact.location,
        value: profile.location,
        icon: <MapPin className="size-5" />,
    },
];

const cardClass =
    'group flex h-full flex-col gap-4 rounded-xl border border-white/20 bg-white/10 p-5 text-left transition duration-300';

function ContactCard({ item }: { item: ContactItem }) {
    const { t } = useLocale();
    const content = (
        <>
            <span className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-white text-brand">
                    {item.icon}
                </span>
                {item.href && (
                    <ArrowUpRight className="size-5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                )}
            </span>
            <span>
                <span className="block font-mono text-xs tracking-wider uppercase">
                    {t(item.label)}
                </span>
                <span className="mt-1 block font-medium break-words">
                    {item.value}
                </span>
            </span>
        </>
    );

    if (!item.href) {
        return <div className={cardClass}>{content}</div>;
    }

    const external = item.href.startsWith('http');

    return (
        <a
            href={item.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            className={`${cardClass} hover:-translate-y-1 hover:bg-white hover:text-brand`}
        >
            {content}
        </a>
    );
}

export function Contact() {
    const { t } = useLocale();

    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="px-3 pt-6 pb-6 sm:px-5"
        >
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand px-5 py-20 text-white md:py-28">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.22)_1px,transparent_1.4px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_20%,transparent_100%)] bg-size-[22px_22px]"
                />

                <div className="relative mx-auto max-w-5xl">
                    <SectionHeading
                        index={5}
                        label={t(sections.contact.label)}
                        title={t(contact.title)}
                        titleId="contact-title"
                        inverted
                    />

                    <Reveal className="-mt-4 mb-12 text-center">
                        <p className="mx-auto max-w-xl text-lg leading-relaxed text-balance text-white">
                            {t(contact.text)}
                        </p>
                    </Reveal>

                    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {items.map((item, itemIndex) => (
                            <li key={item.href ?? item.value}>
                                <Reveal
                                    delay={itemIndex * 0.06}
                                    className="h-full"
                                >
                                    <ContactCard item={item} />
                                </Reveal>
                            </li>
                        ))}
                    </ul>

                    <Reveal className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
                        <a
                            href={`mailto:${profile.email}`}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-brand shadow-sm transition hover:-translate-y-0.5 hover:bg-ink hover:text-white"
                        >
                            <Mail className="size-4" />
                            {t(ui.contact.write)}
                        </a>
                        <a
                            href={profile.cv.href}
                            download={profile.cv.fileName}
                            hrefLang="fr"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-medium transition hover:-translate-y-0.5 hover:bg-white/10"
                        >
                            <Download className="size-4" />
                            {t(ui.downloadCv)}
                        </a>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
