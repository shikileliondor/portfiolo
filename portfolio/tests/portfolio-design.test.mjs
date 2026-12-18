import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) =>
    readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const page = read('resources/js/pages/welcome.tsx');
const styles = read('resources/css/app.css');
const data = read('resources/js/data/portfolio.ts');
const heading = read('resources/js/components/portfolio/section-heading.tsx');
const projects = read('resources/js/components/portfolio/projects.tsx');
const ui = read('resources/js/data/ui.ts');
const i18n = read('resources/js/lib/i18n.tsx');
const header = read('resources/js/components/portfolio/site-header.tsx');

void test('page is built from the portfolio sections in order', () => {
    const order = [
        '<Hero ready={loaded} />',
        '<Projects />',
        '<Skills />',
        '<About />',
        '<Experience />',
        '<Contact />',
    ];
    const positions = order.map((tag) => page.indexOf(tag));
    assert.ok(
        positions.every((position) => position > -1),
        'every section is rendered',
    );
    assert.deepEqual(
        [...positions].sort((a, b) => a - b),
        positions,
        'sections keep their order',
    );
});

void test('sections use the numbered code-comment labels', () => {
    assert.match(heading, /\/\/ \$\{number\} - \$\{label\}/);
    for (const [index, label] of [
        [1, 'Projets'],
        [2, 'Compétences'],
        [3, 'À propos'],
        [4, 'Parcours'],
        [5, 'Contact'],
    ]) {
        assert.ok(
            read(
                'resources/js/components/portfolio/' +
                    {
                        1: 'projects',
                        2: 'skills',
                        3: 'about',
                        4: 'experience',
                        5: 'contact',
                    }[index] +
                    '.tsx',
            ).includes(`index={${index}}`),
            `${label} section is numbered ${index}`,
        );
    }
});

void test('palette is red and white', () => {
    assert.match(styles, /--color-paper: #ffffff/);
    assert.match(styles, /--color-brand: #d71921/);
});

void test('content lives in the data file, with no invented experience figures', () => {
    assert.match(data, /export const webProjects: WebProject\[\]/);
    assert.match(data, /export const mobileProjects: MobileProject\[\]/);
    assert.doesNotMatch(data, /ann[ée]es? d.exp[ée]rience/i);
});

void test('accessibility and performance safeguards stay in place', () => {
    assert.match(page, /<MotionConfig reducedMotion="user">/);
    assert.match(page, /\{t\(ui\.skipLink\)\}/);
    assert.match(
        ui,
        /skipLink: \{ fr: 'Aller au contenu', en: 'Skip to content' \}/,
    );
    assert.match(styles, /:focus-visible/);
    assert.match(styles, /prefers-reduced-motion: reduce/);
    assert.match(projects, /loading="lazy"/);
    assert.match(projects, /decoding="async"/);
    assert.match(projects, /aria-label=\{t\(ui\.projects\.previous\)\}/);
    assert.match(ui, /fr: 'Projet précédent', en: 'Previous project'/);
});

void test('old showcase components are gone', () => {
    for (const file of [
        'amour-sunrise-preloader',
        'liquid-morph-floating-menu',
        'phone-mockups-1',
        'integration-card',
    ]) {
        assert.equal(
            existsSync(
                new URL(
                    `../resources/js/components/ui/${file}.tsx`,
                    import.meta.url,
                ),
            ),
            false,
            file,
        );
    }
});

void test('a simple BEYAM loading screen runs before the hero', () => {
    const preloader = read('resources/js/components/portfolio/preloader.tsx');
    assert.match(page, /\{!loaded && <Preloader onDone=\{handleLoaded\} \/>\}/);
    assert.ok(
        page.indexOf('<Preloader') < page.indexOf('<Hero'),
        'loading screen comes first',
    );
    assert.match(preloader, /profile\.brand/);
    assert.match(preloader, /role="status"/);
    assert.match(preloader, /useReducedMotion/);
});

void test('web and mobile projects are shown in separate groups', () => {
    assert.match(projects, /id: 'projets-web'/);
    assert.match(projects, /id: 'projets-mobile'/);
    assert.match(projects, /<WebCarousel projects=\{webProjects\} \/>/);
    assert.match(projects, /<MobileShowcase projects=\{mobileProjects\} \/>/);
    assert.match(data, /url: 'https:\/\/dym\.ci\/'/);
});

void test('every project image points to an existing file', () => {
    const images = [...data.matchAll(/image: '([^']+)'/g)].map(
        (match) => match[1],
    );
    assert.ok(images.includes('/images/projects/dym-site.jpg'));
    for (const image of images) {
        assert.ok(
            existsSync(new URL(`../public${image}`, import.meta.url)),
            image,
        );
    }
});

void test('skills include the technologies listed in the CV', () => {
    for (const tech of [
        'NestJS',
        'PostgreSQL',
        'Docker',
        'CI/CD',
        'JavaScript',
        'Vue.js',
        'Codex',
        'Node.js',
        'Java',
    ]) {
        assert.ok(data.includes(`'${tech}'`), tech);
    }
});

void test('the CV is linked and the Parcours section uses the CV data', () => {
    assert.match(data, /href: '\/cv-yann-morel-effobi\.pdf'/);
    assert.ok(
        existsSync(
            new URL('../public/cv-yann-morel-effobi.pdf', import.meta.url),
        ),
        'the CV file exists',
    );
    assert.match(data, /fr: 'Certification MOS Office 365 Expert'/);
    assert.match(data, /Développeur Back-end \(stage\)/);
    assert.match(page, /<Experience \/>/);
});

void test('the site speaks French and English, French first', () => {
    assert.match(i18n, /export const locales = \['fr', 'en'\] as const/);
    assert.match(i18n, /export const defaultLocale: Locale = 'fr'/);
    assert.match(page, /<LocaleProvider>/);
    assert.match(header, /<LanguageSwitch \/>/);

    for (const [name, source] of [
        ['portfolio.ts', data],
        ['ui.ts', ui],
    ]) {
        const french = source.match(/\bfr: /g) ?? [];
        const english = source.match(/\ben: /g) ?? [];
        assert.ok(french.length > 0, `${name} has French texts`);
        assert.equal(
            english.length,
            french.length,
            `every French text in ${name} has its English version`,
        );
    }
});

void test('the English CV button says the CV is in French', () => {
    assert.match(ui, /downloadCv: \{[^}]*en: '[^']*\(French\)'/);
    assert.match(ui, /cv: \{ fr: 'Mon CV', en: 'CV \(French\)' \}/);
});
