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
    assert.match(page, /Aller au contenu/);
    assert.match(styles, /:focus-visible/);
    assert.match(styles, /prefers-reduced-motion: reduce/);
    assert.match(projects, /loading="lazy"/);
    assert.match(projects, /decoding="async"/);
    assert.match(projects, /aria-label="Projet précédent"/);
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
    assert.match(data, /title: 'Certification MOS Office 365 Expert'/);
    assert.match(data, /Développeur Back-end \(stage\)/);
    assert.match(page, /<Experience \/>/);
});
