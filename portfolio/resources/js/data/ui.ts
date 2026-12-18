/**
 * The interface's own words (buttons, menus, section names, screen-reader
 * labels), in French and English. The portfolio's content lives in
 * portfolio.ts.
 */
import type { Label, Locale, Text } from '@/lib/i18n';

type Section = { id: string; label: Label };

export const sections = {
    projects: {
        id: 'projets',
        label: { fr: 'Projets', en: 'Projects' },
        title: { fr: 'Réalisations', en: 'Selected work' },
    },
    skills: {
        id: 'competences',
        label: { fr: 'Compétences', en: 'Skills' },
        title: { fr: 'Technologies & outils', en: 'Technologies & tools' },
    },
    about: {
        id: 'a-propos',
        label: { fr: 'À propos', en: 'About' },
    },
    experience: {
        id: 'parcours',
        label: { fr: 'Parcours', en: 'Background' },
        title: { fr: 'Expérience & formation', en: 'Experience & education' },
    },
    contact: {
        id: 'contact',
        label: 'Contact',
    },
} satisfies Record<string, Section & { title?: Text }>;

export const navigation: Section[] = [
    sections.projects,
    sections.skills,
    sections.about,
    sections.experience,
    sections.contact,
];

/** Each language's name, written in that language. */
export const languageNames: Record<Locale, string> = {
    fr: 'Français',
    en: 'English',
};

export const ui = {
    skipLink: { fr: 'Aller au contenu', en: 'Skip to content' },
    loading: { fr: 'Chargement du portfolio…', en: 'Loading the portfolio…' },
    languageSwitch: { fr: 'Langue du site', en: 'Site language' },
    header: {
        home: { fr: 'retour en haut de page', en: 'back to top' },
        mainNav: { fr: 'Navigation principale', en: 'Main navigation' },
        mobileNav: { fr: 'Navigation mobile', en: 'Mobile navigation' },
        openMenu: { fr: 'Ouvrir le menu', en: 'Open menu' },
        closeMenu: { fr: 'Fermer le menu', en: 'Close menu' },
        cv: { fr: 'Mon CV', en: 'CV (French)' },
    },
    /** The CV only exists in French: the English label says so. */
    downloadCv: { fr: 'Télécharger mon CV', en: 'Download my CV (French)' },
    hero: {
        label: { fr: 'Présentation', en: 'Introduction' },
        contact: { fr: 'Me contacter', en: 'Contact me' },
        scroll: 'SCROLL',
    },
    projects: {
        types: { fr: 'Types de projets', en: 'Project types' },
        web: {
            tag: 'Web',
            title: {
                fr: 'Sites & applications web',
                en: 'Websites & web apps',
            },
            unit: { fr: 'projets', en: 'projects' },
        },
        mobile: {
            tag: 'Mobile',
            title: { fr: 'Applications mobiles', en: 'Mobile apps' },
            unit: { fr: 'applications', en: 'apps' },
        },
        stack: { fr: 'Technologies utilisées', en: 'Technologies used' },
        preview: {
            fr: (name: string) => `Aperçu de ${name}`,
            en: (name: string) => `Preview of ${name}`,
        },
        carousel: { fr: 'carrousel', en: 'carousel' },
        carouselLabel: { fr: 'Projets web', en: 'Web projects' },
        slide: { fr: 'diapositive', en: 'slide' },
        slideLabel: {
            fr: (position: number, total: number, name: string) =>
                `${position} sur ${total} : ${name}`,
            en: (position: number, total: number, name: string) =>
                `${position} of ${total}: ${name}`,
        },
        previous: { fr: 'Projet précédent', en: 'Previous project' },
        next: { fr: 'Projet suivant', en: 'Next project' },
        show: {
            fr: (name: string) => `Voir ${name}`,
            en: (name: string) => `Show ${name}`,
        },
        visit: { fr: 'Voir le site', en: 'Visit the site' },
        swipe: {
            fr: 'Glissez pour voir la suite →',
            en: 'Swipe to see more →',
        },
    },
    experience: {
        work: {
            tag: { fr: 'Expérience', en: 'Experience' },
            title: { fr: 'Expérience professionnelle', en: 'Work experience' },
        },
        education: {
            tag: { fr: 'Formation', en: 'Education' },
            title: {
                fr: 'Diplômes & certification',
                en: 'Degrees & certification',
            },
        },
        languages: { fr: 'Langues', en: 'Languages' },
        interests: { fr: 'Centres d’intérêt', en: 'Interests' },
    },
    contact: {
        email: { fr: 'E-mail', en: 'Email' },
        location: { fr: 'Localisation', en: 'Location' },
        write: { fr: 'Écrire un e-mail', en: 'Send an email' },
    },
    footer: {
        backToTop: { fr: 'Retour en haut', en: 'Back to top' },
    },
};
