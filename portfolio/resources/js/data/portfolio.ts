/**
 * All of the portfolio's content lives here.
 * Edit texts, projects and links in this file, not inside the components.
 */

type BaseProject = {
    name: string;
    category: string;
    description: string;
    stack: string[];
};

/** A website or web app, shown in a browser frame. */
export type WebProject = BaseProject & {
    /** Shown in the browser frame's address bar. */
    domain: string;
    url?: string;
    /** Screenshot of the site. Without one, a branded placeholder is shown. */
    image?: string;
    imageAlt?: string;
    /** Show the whole screenshot instead of cropping it to a 16:10 frame. */
    fullImage?: boolean;
};

/** A mobile app, shown in a phone frame. */
export type MobileProject = BaseProject & {
    image: string;
    imageAlt: string;
};

export type SkillGroup = {
    label: string;
    items: string[];
    /** Short sentence shown under the title. */
    note?: string;
    /** Takes a whole row of the grid. */
    wide?: boolean;
};

export type Fact = {
    value: string;
    label: string;
};

/** One step of the "Parcours" timeline: a job or a diploma. */
export type TimelineItem = {
    title: string;
    place: string;
    period?: string;
    /** Small highlighted label, e.g. "En poste". */
    badge?: string;
    details?: string[];
};

export const profile = {
    firstName: 'Yann-Morel',
    lastName: 'Effobi',
    brand: 'BEYAM',
    role: { lead: 'Développeur Full Stack', highlight: 'Web & Mobile' },
    location: 'Abidjan, Côte d’Ivoire',
    email: 'morelyann10@gmail.com',
    cv: {
        href: '/cv-yann-morel-effobi.pdf',
        fileName: 'CV-Yann-Morel-Effobi.pdf',
    },
    availability: 'Disponible pour de nouveaux projets',
    intro: 'Je conçois et développe des applications web et mobiles avec Laravel, React, TypeScript et Flutter, de la première maquette jusqu’à la mise en ligne. Basé à Abidjan, je construis des outils simples, rapides et pensés pour les personnes qui les utilisent.',
};

export const socials = {
    github: 'https://github.com/shikileliondor/shikileliondor',
    linkedin: 'https://www.linkedin.com/in/yann-morel-effobi-brou-5474782a1',
};

export const navigation = [
    { id: 'projets', label: 'Projets' },
    { id: 'competences', label: 'Compétences' },
    { id: 'a-propos', label: 'À propos' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'contact', label: 'Contact' },
] as const;

export const webProjects: WebProject[] = [
    {
        name: 'DYM Manufacture',
        category: 'Plateforme institutionnelle\u00a0· En\u00a0ligne',
        description:
            'Refonte du site d’une entreprise de fabrication métallique à Abidjan : activités, réalisations, actualités, demande de devis et gestion des candidatures, avec analyse des CV par IA.',
        stack: ['Laravel', 'React', 'MySQL', 'API REST', 'IA'],
        image: '/images/projects/dym-site.jpg',
        imageAlt: 'Page d’accueil du site DYM Manufacture',
        fullImage: true,
        url: 'https://dym.ci/',
        domain: 'dym.ci',
    },
    {
        name: 'IvoirCuisson.ci',
        category: 'Site e-commerce\u00a0· En\u00a0ligne',
        description:
            'Site vitrine et boutique en ligne pour une marque ivoirienne d’équipements de cuisson. Barbecues, fumoirs et foyers sont présentés clairement, et le visiteur arrive vite aux produits.',
        stack: ['Laravel', 'React', 'E-commerce'],
        image: '/images/projects/ivoircuisson-site.png',
        imageAlt: 'Page d’accueil du site IvoirCuisson.ci',
        url: 'https://www.ivoircuisson.ci/',
        domain: 'ivoircuisson.ci',
    },
    {
        name: 'Dymora',
        category: 'ERP · Application web',
        description:
            'Un ERP qui réunit cinq domaines métiers : achats, stocks, finances, trésorerie et flotte, avec des circuits de validation.',
        stack: ['Laravel', 'React', 'MySQL', 'API REST'],
        domain: 'dymora',
    },
    {
        name: 'Gestion scolaire',
        category: 'Application web',
        description:
            'Un tableau de bord pour piloter un établissement : inscriptions, classes, paiements et suivi du quotidien réunis au même endroit.',
        stack: ['Laravel', 'React', 'Tailwind CSS'],
        image: '/images/projects/erp-scolaire-dashboard.jpeg',
        imageAlt: 'Tableau de bord de l’application de gestion scolaire',
        domain: 'gestion-scolaire',
    },
];

export const mobileProjects: MobileProject[] = [
    {
        name: 'REV Connect',
        category: 'Gestion communautaire',
        description:
            'L’application de l’église Foursquare Révélation : membres, événements, finances, actualités et notifications push, pour gérer et suivre la vie de la communauté.',
        stack: ['Flutter', 'Laravel', 'MySQL', 'Firebase'],
        image: '/images/projects/rev-connect-mobile.jpg',
        imageAlt: 'Écran d’accueil de l’application REV Connect',
    },
    {
        name: 'BEYAM Budget',
        category: 'Finances personnelles',
        description:
            'Suivre ses revenus, ses dépenses et son budget du mois depuis une interface lisible au premier coup d’œil.',
        stack: ['Flutter', 'Laravel', 'UI/UX'],
        image: '/images/projects/beyam-budget-mobile.jpeg',
        imageAlt: 'Écran d’accueil de l’application BEYAM Budget',
    },
    {
        name: 'Oriente Moi',
        category: 'Orientation scolaire',
        description:
            'Aider les jeunes à trouver leur filière, leur métier et leur école en Côte d’Ivoire, selon leur projet.',
        stack: ['Mobile', 'Laravel', 'UI/UX'],
        image: '/images/projects/oriente-moi-mobile.jpeg',
        imageAlt: 'Écran de bienvenue de l’application Oriente Moi',
    },
    {
        name: 'IvoireQuiz',
        category: 'Application éducative',
        description:
            'Un quiz de culture générale ivoirienne, avec progression, classement et compétition.',
        stack: ['Flutter', 'Laravel', 'MySQL', 'API REST'],
        image: '/images/projects/ivoire-quiz-mobile.jpeg',
        imageAlt: 'Écran de l’application IvoireQuiz',
    },
];

export const projectsNote =
    'D’autres réalisations restent confidentielles et ne sont pas présentées ici.';

export const skillGroups: SkillGroup[] = [
    {
        label: 'Back-end & API',
        items: ['PHP', 'Laravel', 'Node.js', 'NestJS', 'Java', 'API REST'],
    },
    {
        label: 'Front-end',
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
    { label: 'Mobile', items: ['Flutter', 'Dart', 'Firebase'] },
    {
        label: 'Bases de données',
        items: ['MySQL', 'PostgreSQL', 'SQL', 'Modélisation', 'Migrations'],
    },
    {
        label: 'Conception logicielle',
        items: [
            'UML',
            'Merise',
            'MCD/MLD',
            'Architecture logicielle',
            'Analyse des besoins',
            'UI/UX',
            'Figma',
        ],
    },
    {
        label: 'Systèmes & sécurité',
        items: [
            'Linux (Ubuntu)',
            'VPS',
            'cPanel',
            'Authentification',
            'Rôles & permissions',
        ],
    },
    {
        label: 'Outils & méthodes',
        items: [
            'Git',
            'GitHub',
            'Postman',
            'Docker',
            'CI/CD',
            'Vite',
            'Tests',
            'Documentation',
            'Gestion de projet',
        ],
    },
    {
        label: 'IA & automatisation',
        note: 'J’intègre des API d’IA générative dans mes projets et j’utilise des agents IA pour accélérer mon travail.',
        items: [
            'API d’IA générative',
            'Analyse de CV et de documents',
            'ChatGPT',
            'Claude',
            'Gemini',
            'Codex',
        ],
    },
];

export const about = {
    title: 'Qui suis-je ?',
    paragraphs: [
        'Je m’appelle Yann-Morel Effobi. Je suis développeur full stack web et mobile chez DYM Manufacture, à Abidjan, et je signe mes projets personnels sous le nom BEYAM.',
        'Je travaille de bout en bout : je pars d’un besoin concret, je conçois l’architecture et l’interface, puis je construis, je teste et je déploie le produit, avec Laravel côté serveur et React ou Flutter côté écran.',
        'Mes projets parlent souvent de la Côte d’Ivoire : orientation scolaire, culture, gestion d’école, commerce local, industrie. J’aime créer des outils utiles aux gens qui m’entourent.',
        'J’apprends en construisant. Chaque projet m’aide à mieux comprendre un besoin, à tester une idée et à livrer quelque chose de clair.',
    ],
};

export const facts: Fact[] = [
    {
        value: String(webProjects.length + mobileProjects.length).padStart(
            2,
            '0',
        ),
        label: 'Projets présentés',
    },
    { value: 'Web + Mobile', label: 'Deux terrains de jeu' },
    { value: '2024 → 2026', label: 'Période des réalisations' },
    { value: 'Abidjan', label: 'Basé en Côte d’Ivoire' },
];

export const experience: TimelineItem[] = [
    {
        title: 'Développeur Full Stack Web & Mobile',
        place: 'DYM Manufacture · Abidjan · Temps plein',
        period: 'Janvier 2026 — aujourd’hui',
        badge: 'En poste',
        details: [
            'Analyser les besoins métiers, définir les solutions techniques et suivre les projets.',
            'Concevoir des architectures logicielles et des API REST ; développer des applications web, mobiles et ERP.',
            'Intégrer des pointeuses biométriques et configurer des services sur VPS Linux.',
            'Assurer les tests, le déploiement, la maintenance et l’optimisation des applications.',
        ],
    },
    {
        title: 'Développeur Back-end (stage)',
        place: 'DYM Manufacture · Abidjan',
        period: 'Septembre — décembre 2025',
        details: [
            'Développer des API REST, la logique métier et des bases de données relationnelles.',
            'Contribuer aux modules ERP (stocks, achats, CRM) et à l’intégration front-end.',
            'Corriger les anomalies et automatiser des processus internes.',
        ],
    },
];

export const education: TimelineItem[] = [
    {
        title: 'BTS Informatique — Développeur d’applications',
        place: 'Pigier Côte d’Ivoire',
        period: 'Session 2025',
        badge: 'Admissible',
        details: ['Soutenance prévue en décembre 2026.'],
    },
    {
        title: 'Certification MOS Office 365 Expert',
        place: 'Microsoft Office Specialist',
    },
    {
        title: 'Baccalauréat scientifique (série D)',
        place: 'Collège Monajoce',
        period: '2023',
    },
];

export const languages = [
    { name: 'Français', level: 'Courant' },
    { name: 'Anglais', level: 'Notions et compréhension technique' },
];

export const interests = ['Mangas', 'Musique', 'Cybersécurité'];

export const contact = {
    title: 'Travaillons ensemble',
    text: 'Un projet web ou mobile, une mission, une simple question ? Écrivez-moi : je serai ravi d’en parler.',
};
