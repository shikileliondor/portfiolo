/**
 * All of the portfolio's content lives here, in French and English.
 * Edit texts, projects and links in this file, not inside the components.
 * A `{ fr, en }` pair holds both languages; a plain string reads the same in
 * both (names, brands, technologies). Buttons and menus are in ui.ts.
 */
import type { Label, Text } from '@/lib/i18n';

type BaseProject = {
    name: Label;
    category: Text;
    description: Text;
    stack: Label[];
};

/** A website or web app, shown in a browser frame. */
export type WebProject = BaseProject & {
    /** Shown in the browser frame's address bar. */
    domain: string;
    url?: string;
    /** Screenshot of the site. Without one, a branded placeholder is shown. */
    image?: string;
    imageAlt?: Text;
    /** Show the whole screenshot instead of cropping it to a 16:10 frame. */
    fullImage?: boolean;
};

/** A mobile app, shown in a phone frame. */
export type MobileProject = BaseProject & {
    image: string;
    imageAlt: Text;
};

export type SkillGroup = {
    label: Text;
    items: Label[];
    /** Short sentence shown under the title. */
    note?: Text;
    /** Takes a whole row of the grid. */
    wide?: boolean;
};

export type Fact = {
    value: string;
    label: Text;
};

/** One step of the "Parcours" timeline: a job or a diploma. */
export type TimelineItem = {
    title: Text;
    place: Label;
    period?: Label;
    /** Small highlighted label, e.g. "En poste". */
    badge?: Text;
    /** The job held today: its dot on the timeline is filled. */
    current?: boolean;
    details?: Text[];
};

export type Language = {
    name: Text;
    level: Text;
};

const restApi: Text = { fr: 'API REST', en: 'REST API' };

export const profile = {
    firstName: 'Yann-Morel',
    lastName: 'Effobi',
    brand: 'BEYAM',
    role: {
        lead: { fr: 'Développeur Full Stack', en: 'Full Stack Developer for' },
        highlight: 'Web & Mobile',
    },
    location: 'Abidjan, Côte d’Ivoire',
    email: 'morelyann10@gmail.com',
    cv: {
        href: '/cv-yann-morel-effobi.pdf',
        fileName: 'CV-Yann-Morel-Effobi.pdf',
    },
    availability: {
        fr: 'Disponible pour de nouveaux projets',
        en: 'Available for new projects',
    },
    intro: {
        fr: 'Je conçois et développe des applications web et mobiles avec Laravel, React, TypeScript et Flutter, de la première maquette jusqu’à la mise en ligne. Basé à Abidjan, je construis des outils simples, rapides et pensés pour les personnes qui les utilisent.',
        en: 'I design and build web and mobile apps with Laravel, React, TypeScript and Flutter, from the first mockup to launch. Based in Abidjan, I build simple, fast tools designed around the people who use them.',
    },
};

export const socials = {
    github: 'https://github.com/shikileliondor/shikileliondor',
    linkedin: 'https://www.linkedin.com/in/yann-morel-effobi-brou-5474782a1',
};

export const webProjects: WebProject[] = [
    {
        name: 'DYM Manufacture',
        category: {
            fr: 'Plateforme institutionnelle\u00a0· En\u00a0ligne',
            en: 'Corporate platform\u00a0· Live',
        },
        description: {
            fr: 'Refonte du site d’une entreprise de fabrication métallique à Abidjan : activités, réalisations, actualités, demande de devis et gestion des candidatures, avec analyse des CV par IA.',
            en: 'Redesign of the website of a metal fabrication company in Abidjan: activities, past work, news, quote requests and job applications, with AI-powered CV screening.',
        },
        stack: ['Laravel', 'React', 'MySQL', restApi, { fr: 'IA', en: 'AI' }],
        image: '/images/projects/dym-site.jpg',
        imageAlt: {
            fr: 'Page d’accueil du site DYM Manufacture',
            en: 'Home page of the DYM Manufacture website',
        },
        fullImage: true,
        url: 'https://dym.ci/',
        domain: 'dym.ci',
    },
    {
        name: 'IvoirCuisson.ci',
        category: {
            fr: 'Site e-commerce\u00a0· En\u00a0ligne',
            en: 'E-commerce site\u00a0· Live',
        },
        description: {
            fr: 'Site vitrine et boutique en ligne pour une marque ivoirienne d’équipements de cuisson. Barbecues, fumoirs et foyers sont présentés clairement, et le visiteur arrive vite aux produits.',
            en: 'Showcase site and online store for an Ivorian brand of cooking equipment. Barbecues, smokers and fire pits are clearly presented, and visitors get to the products quickly.',
        },
        stack: ['Laravel', 'React', 'E-commerce'],
        image: '/images/projects/ivoircuisson-site.png',
        imageAlt: {
            fr: 'Page d’accueil du site IvoirCuisson.ci',
            en: 'Home page of the IvoirCuisson.ci website',
        },
        url: 'https://www.ivoircuisson.ci/',
        domain: 'ivoircuisson.ci',
    },
    {
        name: 'Dymora',
        category: { fr: 'ERP · Application web', en: 'ERP · Web app' },
        description: {
            fr: 'Un ERP qui réunit cinq domaines métiers : achats, stocks, finances, trésorerie et flotte, avec des circuits de validation.',
            en: 'An ERP that brings together five business areas: purchasing, inventory, finance, treasury and fleet, with approval workflows.',
        },
        stack: ['Laravel', 'React', 'MySQL', restApi],
        domain: 'dymora',
    },
    {
        name: { fr: 'Gestion scolaire', en: 'School management' },
        category: { fr: 'Application web', en: 'Web app' },
        description: {
            fr: 'Un tableau de bord pour piloter un établissement : inscriptions, classes, paiements et suivi du quotidien réunis au même endroit.',
            en: 'A dashboard to run a school: enrolment, classes, payments and day-to-day follow-up, all in one place.',
        },
        stack: ['Laravel', 'React', 'Tailwind CSS'],
        image: '/images/projects/erp-scolaire-dashboard.jpeg',
        imageAlt: {
            fr: 'Tableau de bord de l’application de gestion scolaire',
            en: 'Dashboard of the school management app',
        },
        domain: 'gestion-scolaire',
    },
];

export const mobileProjects: MobileProject[] = [
    {
        name: 'REV Connect',
        category: { fr: 'Gestion communautaire', en: 'Community management' },
        description: {
            fr: 'L’application de l’église Foursquare Révélation : membres, événements, finances, actualités et notifications push, pour gérer et suivre la vie de la communauté.',
            en: 'The app of the Foursquare Révélation church: members, events, finances, news and push notifications, to manage and follow the life of the community.',
        },
        stack: ['Flutter', 'Laravel', 'MySQL', 'Firebase'],
        image: '/images/projects/rev-connect-mobile.jpg',
        imageAlt: {
            fr: 'Écran d’accueil de l’application REV Connect',
            en: 'Home screen of the REV Connect app',
        },
    },
    {
        name: 'BEYAM Budget',
        category: { fr: 'Finances personnelles', en: 'Personal finance' },
        description: {
            fr: 'Suivre ses revenus, ses dépenses et son budget du mois depuis une interface lisible au premier coup d’œil.',
            en: 'Track your income, expenses and monthly budget in an interface you can read at a glance.',
        },
        stack: ['Flutter', 'Laravel', 'UI/UX'],
        image: '/images/projects/beyam-budget-mobile.jpeg',
        imageAlt: {
            fr: 'Écran d’accueil de l’application BEYAM Budget',
            en: 'Home screen of the BEYAM Budget app',
        },
    },
    {
        name: 'Oriente Moi',
        category: { fr: 'Orientation scolaire', en: 'Study guidance' },
        description: {
            fr: 'Aider les jeunes à trouver leur filière, leur métier et leur école en Côte d’Ivoire, selon leur projet.',
            en: 'Helping young people in Côte d’Ivoire find the field of study, career and school that fit their plans.',
        },
        stack: ['Mobile', 'Laravel', 'UI/UX'],
        image: '/images/projects/oriente-moi-mobile.jpeg',
        imageAlt: {
            fr: 'Écran de bienvenue de l’application Oriente Moi',
            en: 'Welcome screen of the Oriente Moi app',
        },
    },
    {
        name: 'IvoireQuiz',
        category: { fr: 'Application éducative', en: 'Educational app' },
        description: {
            fr: 'Un quiz de culture générale ivoirienne, avec progression, classement et compétition.',
            en: 'A general knowledge quiz about Côte d’Ivoire, with progress tracking, rankings and competition.',
        },
        stack: ['Flutter', 'Laravel', 'MySQL', restApi],
        image: '/images/projects/ivoire-quiz-mobile.jpeg',
        imageAlt: {
            fr: 'Écran de l’application IvoireQuiz',
            en: 'Screen of the IvoireQuiz app',
        },
    },
];

export const projectsNote: Text = {
    fr: 'D’autres réalisations restent confidentielles et ne sont pas présentées ici.',
    en: 'Other projects are confidential and are not shown here.',
};

export const skillGroups: SkillGroup[] = [
    {
        label: { fr: 'Back-end & API', en: 'Back end & APIs' },
        items: ['PHP', 'Laravel', 'Node.js', 'NestJS', 'Java', restApi],
    },
    {
        label: { fr: 'Front-end', en: 'Front end' },
        items: [
            'React',
            'TypeScript',
            'JavaScript',
            'HTML/CSS',
            'Tailwind CSS',
            'Inertia.js',
            'Vue.js',
            'Motion',
        ],
    },
    {
        label: { fr: 'Mobile', en: 'Mobile' },
        items: ['Flutter', 'Dart', 'Firebase'],
    },
    {
        label: { fr: 'Bases de données', en: 'Databases' },
        items: [
            'MySQL',
            'PostgreSQL',
            'SQL',
            { fr: 'Modélisation', en: 'Data modelling' },
            'Migrations',
        ],
    },
    {
        label: { fr: 'Conception logicielle', en: 'Software design' },
        items: [
            'UML',
            'Merise',
            'MCD/MLD',
            { fr: 'Architecture logicielle', en: 'Software architecture' },
            { fr: 'Analyse des besoins', en: 'Requirements analysis' },
            'UI/UX',
            'Figma',
        ],
    },
    {
        label: { fr: 'Systèmes & sécurité', en: 'Systems & security' },
        items: [
            'Linux (Ubuntu)',
            'VPS',
            'cPanel',
            { fr: 'Authentification', en: 'Authentication' },
            { fr: 'Rôles & permissions', en: 'Roles & permissions' },
        ],
    },
    {
        label: { fr: 'Outils & méthodes', en: 'Tools & methods' },
        items: [
            'Git',
            'GitHub',
            'Postman',
            'Docker',
            'CI/CD',
            'Vite',
            { fr: 'Tests', en: 'Testing' },
            'Documentation',
            { fr: 'Gestion de projet', en: 'Project management' },
        ],
    },
    {
        label: { fr: 'IA & automatisation', en: 'AI & automation' },
        note: {
            fr: 'J’intègre des API d’IA générative dans mes projets et j’utilise des agents IA pour accélérer mon travail.',
            en: 'I integrate generative AI APIs into my projects and use AI agents to speed up my work.',
        },
        items: [
            { fr: 'API d’IA générative', en: 'Generative AI APIs' },
            {
                fr: 'Analyse de CV et de documents',
                en: 'CV and document analysis',
            },
            'ChatGPT',
            'Claude',
            'Gemini',
            'Codex',
        ],
    },
];

export const about: { title: Text; paragraphs: Text[] } = {
    title: { fr: 'Qui suis-je ?', en: 'Who am I?' },
    paragraphs: [
        {
            fr: 'Je m’appelle Yann-Morel Effobi. Je suis développeur full stack web et mobile chez DYM Manufacture, à Abidjan, et je signe mes projets personnels sous le nom BEYAM.',
            en: 'My name is Yann-Morel Effobi. I am a full stack web and mobile developer at DYM Manufacture in Abidjan, and I publish my personal projects under the name BEYAM.',
        },
        {
            fr: 'Je travaille de bout en bout : je pars d’un besoin concret, je conçois l’architecture et l’interface, puis je construis, je teste et je déploie le produit, avec Laravel côté serveur et React ou Flutter côté écran.',
            en: 'I work end to end: I start from a real need, design the architecture and the interface, then build, test and ship the product, with Laravel on the server and React or Flutter on the screen.',
        },
        {
            fr: 'Mes projets parlent souvent de la Côte d’Ivoire : orientation scolaire, culture, gestion d’école, commerce local, industrie. J’aime créer des outils utiles aux gens qui m’entourent.',
            en: 'My projects are often about Côte d’Ivoire: study guidance, culture, school management, local business, industry. I like building tools that are useful to the people around me.',
        },
        {
            fr: 'J’apprends en construisant. Chaque projet m’aide à mieux comprendre un besoin, à tester une idée et à livrer quelque chose de clair.',
            en: 'I learn by building. Every project helps me understand a need better, test an idea and deliver something clear.',
        },
    ],
};

export const facts: Fact[] = [
    {
        value: String(webProjects.length + mobileProjects.length).padStart(
            2,
            '0',
        ),
        label: { fr: 'Projets présentés', en: 'Projects shown' },
    },
    {
        value: 'Web + Mobile',
        label: { fr: 'Deux terrains de jeu', en: 'Two playgrounds' },
    },
    {
        value: 'Abidjan',
        label: { fr: 'Basé en Côte d’Ivoire', en: 'Based in Côte d’Ivoire' },
    },
];

export const experience: TimelineItem[] = [
    {
        title: {
            fr: 'Développeur Full Stack Web & Mobile',
            en: 'Full Stack Web & Mobile Developer',
        },
        place: {
            fr: 'DYM Manufacture · Abidjan · Temps plein',
            en: 'DYM Manufacture · Abidjan · Full-time',
        },
        period: {
            fr: 'Janvier 2026 — aujourd’hui',
            en: 'January 2026 — present',
        },
        badge: { fr: 'En poste', en: 'Current' },
        current: true,
        details: [
            {
                fr: 'Analyser les besoins métiers, définir les solutions techniques et suivre les projets.',
                en: 'Analyse business needs, define technical solutions and follow projects through.',
            },
            {
                fr: 'Concevoir des architectures logicielles et des API REST ; développer des applications web, mobiles et ERP.',
                en: 'Design software architectures and REST APIs; build web, mobile and ERP applications.',
            },
            {
                fr: 'Intégrer des pointeuses biométriques et configurer des services sur VPS Linux.',
                en: 'Integrate biometric time clocks and configure services on Linux VPS servers.',
            },
            {
                fr: 'Assurer les tests, le déploiement, la maintenance et l’optimisation des applications.',
                en: 'Handle testing, deployment, maintenance and optimisation of the applications.',
            },
        ],
    },
    {
        title: {
            fr: 'Développeur Back-end (stage)',
            en: 'Back-end Developer (internship)',
        },
        place: 'DYM Manufacture · Abidjan',
        period: {
            fr: 'Septembre — décembre 2025',
            en: 'September — December 2025',
        },
        details: [
            {
                fr: 'Développer des API REST, la logique métier et des bases de données relationnelles.',
                en: 'Build REST APIs, business logic and relational databases.',
            },
            {
                fr: 'Contribuer aux modules ERP (stocks, achats, CRM) et à l’intégration front-end.',
                en: 'Contribute to ERP modules (inventory, purchasing, CRM) and to front-end integration.',
            },
            {
                fr: 'Corriger les anomalies et automatiser des processus internes.',
                en: 'Fix bugs and automate internal processes.',
            },
        ],
    },
];

export const education: TimelineItem[] = [
    {
        title: {
            fr: 'BTS Informatique — Développeur d’applications',
            en: 'BTS in Computer Science — Application Developer',
        },
        place: 'Pigier Côte d’Ivoire',
        period: { fr: 'Session 2025', en: '2025 exam session' },
        badge: { fr: 'Admissible', en: 'Written exams passed' },
    },
    {
        title: {
            fr: 'Certification MOS Office 365 Expert',
            en: 'MOS Office 365 Expert certification',
        },
        place: 'Microsoft Office Specialist',
    },
    {
        title: {
            fr: 'Baccalauréat scientifique (série D)',
            en: 'Scientific baccalaureate (series D)',
        },
        place: 'Collège Monajoce',
        period: '2023',
    },
];

export const languages: Language[] = [
    {
        name: { fr: 'Français', en: 'French' },
        level: { fr: 'Courant', en: 'Fluent' },
    },
    {
        name: { fr: 'Anglais', en: 'English' },
        level: {
            fr: 'Notions et compréhension technique',
            en: 'Basics, with technical reading',
        },
    },
];

export const interests: Text[] = [
    { fr: 'Mangas', en: 'Manga' },
    { fr: 'Musique', en: 'Music' },
    { fr: 'Cybersécurité', en: 'Cybersecurity' },
];

export const contact: { title: Text; text: Text } = {
    title: { fr: 'Travaillons ensemble', en: 'Let’s work together' },
    text: {
        fr: 'Un projet web ou mobile, une mission, une simple question ? Écrivez-moi : je serai ravi d’en parler.',
        en: 'A web or mobile project, a role to fill, or just a question? Write to me: I’d be glad to talk about it.',
    },
};
