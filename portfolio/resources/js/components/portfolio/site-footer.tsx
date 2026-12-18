import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { ui } from '@/data/ui';
import { useLocale } from '@/lib/i18n';

export function SiteFooter() {
    const { t } = useLocale();
    const year = new Date().getFullYear();

    return (
        <footer className="px-5 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-ink-soft sm:flex-row sm:text-left">
                <p>
                    © {year} {profile.firstName} {profile.lastName}
                    <span className="text-brand"> · </span>
                    {t(profile.role.lead)} {profile.role.highlight}
                </p>
                <a
                    href="#accueil"
                    className="inline-flex items-center gap-2 py-3 font-mono text-xs transition-colors hover:text-brand"
                >
                    {t(ui.footer.backToTop)}
                    <ArrowUp className="size-4" />
                </a>
            </div>
        </footer>
    );
}
