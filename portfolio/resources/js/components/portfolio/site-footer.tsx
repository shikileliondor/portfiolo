import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function SiteFooter() {
    return (
        <footer className="border-t border-white/10 px-5 py-8 sm:px-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 font-mono text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
                <p>
                    © 2026 {profile.brand.toUpperCase()} — Conçu et développé à
                    Abidjan.
                </p>
                <a
                    href="#top"
                    className="inline-flex items-center gap-1.5 transition hover:text-acid"
                >
                    <ArrowUp className="h-3.5 w-3.5" />
                    haut de page
                </a>
            </div>
        </footer>
    );
}
