import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { LanguageSwitch } from '@/components/portfolio/language-switch';
import { profile } from '@/data/portfolio';
import { navigation, ui } from '@/data/ui';
import { useLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/** Highlights the nav link of the section currently in the middle of the screen. */
function useActiveSection(ids: readonly string[]) {
    const [active, setActive] = useState('');

    useEffect(() => {
        const sections = ids
            .map((id) => document.getElementById(id))
            .filter((section): section is HTMLElement => section !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                }
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );

        for (const section of sections) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, [ids]);

    return active;
}

const sectionIds = navigation.map((item) => item.id);

export function SiteHeader() {
    const { t } = useLocale();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const active = useActiveSection(sectionIds);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);

        return () => window.removeEventListener('keydown', onKeyDown);
    }, [menuOpen]);

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-40 px-5 py-3 backdrop-blur-lg transition-colors duration-300 md:px-10 md:py-4',
                menuOpen
                    ? 'border-b border-line bg-white'
                    : scrolled
                      ? 'border-b border-line bg-white/80'
                      : 'border-b border-transparent bg-white/30',
            )}
        >
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6">
                <a
                    href="#accueil"
                    className="font-heading text-2xl font-bold tracking-tight md:text-3xl"
                    aria-label={`${profile.brand}, ${t(ui.header.home)}`}
                    onClick={() => setMenuOpen(false)}
                >
                    {profile.brand}
                    <span className="text-brand">.</span>
                </a>

                <nav
                    aria-label={t(ui.header.mainNav)}
                    className="hidden md:block"
                >
                    <ul className="flex items-center gap-1">
                        {navigation.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    aria-current={
                                        active === item.id ? 'true' : undefined
                                    }
                                    className={cn(
                                        'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-brand',
                                        active === item.id
                                            ? 'text-brand'
                                            : 'text-ink-soft',
                                    )}
                                >
                                    {t(item.label)}
                                    {active === item.id && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand"
                                        />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-3">
                    <LanguageSwitch />

                    <a
                        href={profile.cv.href}
                        download={profile.cv.fileName}
                        hrefLang="fr"
                        className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-deep md:inline-flex"
                    >
                        {t(ui.header.cv)}
                    </a>

                    <button
                        type="button"
                        className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand md:hidden"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={t(
                            menuOpen ? ui.header.closeMenu : ui.header.openMenu,
                        )}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.nav
                        id="mobile-menu"
                        aria-label={t(ui.header.mobileNav)}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden md:hidden"
                    >
                        <ul className="flex flex-col gap-1 pt-4 pb-2">
                            {navigation.map((item, index) => (
                                <li key={item.id}>
                                    <a
                                        href={`#${item.id}`}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-baseline gap-3 rounded-lg px-2 py-3 font-heading text-2xl font-semibold transition-colors hover:bg-brand-soft hover:text-brand"
                                    >
                                        <span className="font-mono text-xs font-normal text-brand">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        {t(item.label)}
                                    </a>
                                </li>
                            ))}
                            <li className="pt-2">
                                <a
                                    href={profile.cv.href}
                                    download={profile.cv.fileName}
                                    hrefLang="fr"
                                    className="flex justify-center rounded-lg bg-brand px-4 py-3 font-medium text-white"
                                >
                                    {t(ui.downloadCv)}
                                </a>
                            </li>
                        </ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
