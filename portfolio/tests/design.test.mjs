import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) =>
    readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const page = read('resources/js/pages/welcome.tsx');
const styles = read('resources/css/app.css');
const data = read('resources/js/data/portfolio.ts');
const header = read('resources/js/components/portfolio/site-header.tsx');
const projects = read('resources/js/components/portfolio/projects-section.tsx');

test('page assembles every section of the dark portfolio', () => {
    for (const component of [
        'SiteHeader',
        'Hero',
        'AboutSection',
        'ProjectsSection',
        'StackSection',
        'ContactSection',
        'SiteFooter',
    ]) {
        assert.match(page, new RegExp(`<${component} />`));
    }
});

test('navigation targets sections that exist', () => {
    const sections = {
        top: 'hero.tsx',
        about: 'about-section.tsx',
        projects: 'projects-section.tsx',
        stack: 'stack-section.tsx',
        contact: 'contact-section.tsx',
    };

    for (const [id, file] of Object.entries(sections)) {
        assert.match(data, new RegExp(`id: '${id}'`));
        assert.match(
            read(`resources/js/components/portfolio/${file}`),
            new RegExp(`id="${id}"`),
        );
    }

    assert.match(header, /aria-current/);
    assert.match(header, /aria-expanded=\{open\}/);
});

test('old showcase components are gone', () => {
    assert.equal(
        existsSync(new URL('../resources/js/components/ui', import.meta.url)),
        false,
    );
    assert.doesNotMatch(
        page,
        /AmourSunrisePreloader|LiquidMorphFloatingMenu|PhoneMockupBasic|IntegrationCardDemo/,
    );
});

test('accessibility and performance safeguards stay in place', () => {
    assert.match(page, /<MotionConfig reducedMotion="user">/);
    assert.match(page, /href="#main"/);
    assert.match(styles, /:focus-visible/);
    assert.match(styles, /prefers-reduced-motion: reduce/);
    assert.match(projects, /loading="lazy"/);
    assert.match(projects, /decoding="async"/);
});

test('content is kept from the previous version', () => {
    for (const text of [
        'IvoireQuiz',
        'Oriente Moi',
        'BEYAM Budget',
        'IvoirCuisson.ci',
        'Gestion scolaire',
        'morelyann10@gmail.com',
        '/cv-yann-morel-effobi.pdf',
    ]) {
        assert.ok(data.includes(text), `missing: ${text}`);
    }
});
