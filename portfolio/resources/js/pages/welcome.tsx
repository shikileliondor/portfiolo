import { Head } from '@inertiajs/react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from '@/components/portfolio/about-section';
import { ContactSection } from '@/components/portfolio/contact-section';
import { Hero } from '@/components/portfolio/hero';
import { ProjectsSection } from '@/components/portfolio/projects-section';
import { SiteFooter } from '@/components/portfolio/site-footer';
import { SiteHeader } from '@/components/portfolio/site-header';
import { StackSection } from '@/components/portfolio/stack-section';

export default function Welcome() {
    return (
        <>
            <Head title="BEYAM — Portfolio" />
            <MotionConfig reducedMotion="user">
                <a
                    href="#main"
                    className="sr-only rounded-lg bg-acid px-4 py-2 font-mono text-xs text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
                >
                    Aller au contenu
                </a>
                <SiteHeader />
                <main id="main" className="overflow-x-clip bg-ink text-fg">
                    <Hero />
                    <AboutSection />
                    <ProjectsSection />
                    <StackSection />
                    <ContactSection />
                </main>
                <SiteFooter />
            </MotionConfig>
        </>
    );
}
