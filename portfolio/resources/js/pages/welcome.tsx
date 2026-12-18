import { Head } from '@inertiajs/react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { useCallback, useState } from 'react';
import { About } from '@/components/portfolio/about';
import { Contact } from '@/components/portfolio/contact';
import { Experience } from '@/components/portfolio/experience';
import { Hero } from '@/components/portfolio/hero';
import { Preloader } from '@/components/portfolio/preloader';
import { Projects } from '@/components/portfolio/projects';
import { SiteFooter } from '@/components/portfolio/site-footer';
import { SiteHeader } from '@/components/portfolio/site-header';
import { Skills } from '@/components/portfolio/skills';
import { profile } from '@/data/portfolio';
import { ui } from '@/data/ui';
import { LocaleProvider, useLocale } from '@/lib/i18n';

function Portfolio() {
    const { t } = useLocale();
    const fullName = `${profile.firstName} ${profile.lastName}`;
    const role = `${t(profile.role.lead)} ${profile.role.highlight}`;
    const [loaded, setLoaded] = useState(false);
    const handleLoaded = useCallback(() => setLoaded(true), []);

    return (
        <>
            <Head title={`${fullName} — ${role}`}>
                <meta
                    head-key="description"
                    name="description"
                    content={t(profile.intro)}
                />
            </Head>

            <MotionConfig reducedMotion="user">
                <AnimatePresence>
                    {!loaded && <Preloader onDone={handleLoaded} />}
                </AnimatePresence>

                <a
                    href="#contenu"
                    className="sr-only rounded-lg bg-brand px-4 py-2 font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
                >
                    {t(ui.skipLink)}
                </a>

                <SiteHeader />

                <main id="contenu" className="overflow-x-clip">
                    <Hero ready={loaded} />
                    <Projects />
                    <Skills />
                    <About />
                    <Experience />
                    <Contact />
                </main>

                <SiteFooter />
            </MotionConfig>
        </>
    );
}

export default function Welcome() {
    return (
        <LocaleProvider>
            <Portfolio />
        </LocaleProvider>
    );
}
