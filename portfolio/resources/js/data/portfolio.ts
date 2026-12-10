import type { IconType } from 'react-icons';
import {
    SiGithub,
    SiLaravel,
    SiNestjs,
    SiReact,
    SiTailwindcss,
    SiTypescript,
} from 'react-icons/si';

export const profile = {
    brand: 'beyam',
    firstName: 'Yann-Morel',
    lastName: 'Effobi',
    role: 'Développeur web & mobile',
    tagline:
        'Je conçois des expériences web et mobiles utiles, rapides et agréables à utiliser.',
    location: 'Abidjan, CI',
    speciality: 'Web & Mobile',
    period: '2024 — 2026',
    email: 'morelyann10@gmail.com',
    cv: {
        href: '/cv-yann-morel-effobi.pdf',
        filename: 'CV-Yann-Morel-Effobi.pdf',
    },
    linkedin: 'https://www.linkedin.com/in/yann-morel-effobi-brou-5474782a1',
    github: 'https://github.com/shikileliondor/shikileliondor',
} as const;

export const navigation = [
    { id: 'top', label: 'Accueil' },
    { id: 'about', label: 'À propos' },
    { id: 'projects', label: 'Projets' },
    { id: 'stack', label: 'Technologies' },
    { id: 'contact', label: 'Contact' },
] as const;

export const sectionIds = navigation.map((item) => item.id);

export const about = {
    title: 'Curieux, autonome et attentif aux détails.',
    paragraphs: [
        'Je développe des interfaces web et mobiles en cherchant toujours le bon équilibre entre simplicité, utilité et qualité visuelle.',
        'J’apprends en construisant. Chaque projet est une occasion de comprendre un besoin, tester une idée et livrer une solution claire.',
    ],
    method: {
        steps: ['Penser', 'Créer', 'Affiner'],
        note: 'Du besoin initial jusqu’au produit final.',
    },
    skills: {
        main: ['React', 'Laravel', 'TypeScript'],
        more: ['Tailwind CSS', 'UI/UX', 'Motion'],
    },
};

export type MobileProject = {
    slug: string;
    name: string;
    type: string;
    role: string;
    stack: string[];
    problem: string;
    image: string;
};

export const mobileProjects: MobileProject[] = [
    {
        slug: 'ivoire-quiz',
        name: 'IvoireQuiz',
        type: 'Culture ivoirienne',
        role: 'Conception · Développement mobile',
        stack: ['Mobile', 'UI/UX', 'API'],
        problem:
            'Faire découvrir la culture et l’histoire de la Côte d’Ivoire à travers une expérience ludique, claire et accessible.',
        image: '/images/projects/ivoire-quiz-mobile.jpeg',
    },
    {
        slug: 'oriente-moi',
        name: 'Oriente Moi',
        type: 'Orientation scolaire',
        role: 'Conception · Développement mobile',
        stack: ['Mobile', 'Laravel', 'UI/UX'],
        problem:
            'Aider les jeunes à trouver une filière, un métier et une école adaptés à leur projet en Côte d’Ivoire.',
        image: '/images/projects/oriente-moi-mobile.jpeg',
    },
    {
        slug: 'beyam-budget',
        name: 'BEYAM Budget',
        type: 'Gestion budgétaire',
        role: 'Conception · Développement mobile',
        stack: ['Flutter', 'Laravel', 'UI/UX'],
        problem:
            'Permettre de suivre ses revenus, ses dépenses et son budget mensuel depuis une interface simple et immédiatement compréhensible.',
        image: '/images/projects/beyam-budget-mobile.jpeg',
    },
];

export type WebProject = {
    name: string;
    url: string;
    external: boolean;
    domain: string;
    image: string;
    alt: string;
    description: string;
    stack: string[];
};

export const webProjects: WebProject[] = [
    {
        name: 'IvoirCuisson.ci',
        url: 'https://www.ivoircuisson.ci/',
        external: true,
        domain: 'ivoircuisson.ci',
        image: '/images/projects/ivoircuisson-site.png',
        alt: 'Page d’accueil du site IvoirCuisson.ci',
        description:
            'Un site vitrine et e-commerce ivoirien pensé pour présenter des équipements de cuisson et guider rapidement vers les produits.',
        stack: ['Laravel', 'React', 'E-commerce'],
    },
    {
        name: 'Gestion scolaire',
        url: '/images/projects/erp-scolaire-dashboard.jpeg',
        external: false,
        domain: 'application-scolaire.local',
        image: '/images/projects/erp-scolaire-dashboard.jpeg',
        alt: 'Tableau de bord de l’application ERP Scolaire CI',
        description:
            'Un tableau de bord qui centralise les inscriptions, les classes, les paiements et le suivi quotidien d’un établissement.',
        stack: ['Laravel', 'React', 'Tailwind CSS'],
    },
];

export type Tool = {
    name: string;
    category: string;
    icon: IconType;
};

export const tools: Tool[] = [
    { name: 'React', category: 'interfaces', icon: SiReact },
    { name: 'Laravel', category: 'back-end', icon: SiLaravel },
    { name: 'TypeScript', category: 'langage', icon: SiTypescript },
    { name: 'Tailwind CSS', category: 'styles', icon: SiTailwindcss },
    { name: 'NestJS', category: 'api', icon: SiNestjs },
    { name: 'GitHub', category: 'versionnage', icon: SiGithub },
];

export const keywords = [
    'Web design',
    'Mobile',
    'Laravel',
    'React',
    'UI/UX',
    'Créer',
    'Développer',
    'Simplifier',
    'Livrer',
    'Évoluer',
];
