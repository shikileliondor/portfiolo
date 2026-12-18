import { createContext, use, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

/** The site opens in French; visitors switch with the FR / EN buttons. */
export const defaultLocale: Locale = 'fr';

/** A text written in both languages. */
export type Text = Record<Locale, string>;

/** A plain string when it reads the same in both languages (a name, a brand). */
export type Label = string | Text;

/** Remembers the visitor's choice between visits. */
const storageKey = 'beyam-locale';
/** `?lang=en` opens the English version: a link to share with a recruiter. */
const queryKey = 'lang';

function isLocale(value: unknown): value is Locale {
    return (
        typeof value === 'string' &&
        (locales as readonly string[]).includes(value)
    );
}

function readInitialLocale(): Locale {
    if (typeof window === 'undefined') {
        return defaultLocale;
    }

    const fromLink = new URLSearchParams(window.location.search).get(queryKey);

    if (isLocale(fromLink)) {
        return fromLink;
    }

    try {
        const saved = window.localStorage.getItem(storageKey);

        if (isLocale(saved)) {
            return saved;
        }
    } catch {
        // Storage can be blocked (strict privacy settings): keep the default.
    }

    return defaultLocale;
}

type LocaleContextValue = {
    locale: Locale;
    setLocale: (locale: Locale) => void;
    /** The text in the current language. */
    t: (label: Label) => string;
    /** The current language's entry, for anything that is not a plain text. */
    pick: <T>(value: Record<Locale, T>) => T;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);

    /** The visitor's own choice: remembered, and written in the address. */
    const setLocale = (next: Locale) => {
        setLocaleState(next);

        try {
            window.localStorage.setItem(storageKey, next);
        } catch {
            // Without storage the choice simply lasts until the tab closes.
        }

        // A link copied after switching opens the same language.
        const url = new URL(window.location.href);

        if (next === defaultLocale) {
            url.searchParams.delete(queryKey);
        } else {
            url.searchParams.set(queryKey, next);
        }

        // Pass Inertia's history state through: only the address changes.
        window.history.replaceState(window.history.state, '', url);
    };

    const value: LocaleContextValue = {
        locale,
        setLocale,
        t: (label) => (typeof label === 'string' ? label : label[locale]),
        pick: (entry) => entry[locale],
    };

    return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocale(): LocaleContextValue {
    const context = use(LocaleContext);

    if (!context) {
        throw new Error('useLocale must be used inside <LocaleProvider>.');
    }

    return context;
}
