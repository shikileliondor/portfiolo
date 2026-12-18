import { languageNames, ui } from '@/data/ui';
import { locales, useLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/** FR / EN buttons: the pressed one is the language shown. */
export function LanguageSwitch() {
    const { locale, setLocale, t } = useLocale();

    return (
        <div
            role="group"
            aria-label={t(ui.languageSwitch)}
            className="inline-flex rounded-lg border border-line bg-white p-0.5"
        >
            {locales.map((code) => (
                <button
                    key={code}
                    type="button"
                    lang={code}
                    aria-label={languageNames[code]}
                    aria-pressed={locale === code}
                    onClick={() => setLocale(code)}
                    className={cn(
                        'inline-flex h-9 min-w-10 items-center justify-center rounded-md px-2 font-mono text-xs font-medium transition-colors',
                        locale === code
                            ? 'bg-brand text-white'
                            : 'text-ink-soft hover:text-brand',
                    )}
                >
                    {code.toUpperCase()}
                </button>
            ))}
        </div>
    );
}
