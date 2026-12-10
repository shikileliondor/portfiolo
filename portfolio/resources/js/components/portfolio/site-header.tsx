import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navigation, profile, sectionIds } from '@/data/portfolio';
import { cn } from '@/lib/utils';

function useActiveSection(ids: readonly string[]) {
    const [active, setActive] = useState<string>(ids[0] ?? '');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                }
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );

        for (const id of ids) {
            const element = document.getElementById(id);

            if (element) {
                observer.observe(element);
            }
        }

        return () => observer.disconnect();
    }, [ids]);

    return active;
}

function useScrolled(offset = 12) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > offset);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, [offset]);

    return scrolled;
}

export function SiteHeader() {
    const active = useActiveSection(sectionIds);
    const scrolled = useScrolled();
    const [open, setOpen] = useState(false);

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
                scrolled || open
                    ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl'
                    : 'border-b border-transparent',
            )}
        >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                <a
                    href="#top"
                    className="font-mono text-sm font-bold tracking-tight text-fg"
                    onClick={() => setOpen(false)}
                >
                    <span className="text-acid">~/</span>
                    {profile.brand}
                    <span className="cursor-blink text-acid">_</span>
                </a>

                <nav
                    aria-label="Navigation principale"
                    className="hidden md:block"
                >
                    <ul className="flex items-center gap-1">
                        {navigation.map((item, index) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    aria-current={
                                        active === item.id ? 'true' : undefined
                                    }
                                    className={cn(
                                        'rounded-md px-3 py-2 font-mono text-xs transition-colors',
                                        active === item.id
                                            ? 'text-acid'
                                            : 'text-white/50 hover:text-fg',
                                    )}
                                >
                                    <span className="mr-1 text-white/25">
                                        0{index}.
                                    </span>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button
                    type="button"
                    className="-mr-2 rounded-md p-2 text-fg md:hidden"
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                    onClick={() => setOpen((value) => !value)}
                >
                    {open ? (
                        <X className="h-5 w-5" />
                    ) : (
                        <Menu className="h-5 w-5" />
                    )}
                </button>
            </div>

            {open && (
                <nav
                    id="mobile-menu"
                    aria-label="Navigation mobile"
                    className="border-t border-white/10 px-5 pt-2 pb-5 md:hidden"
                >
                    <ul>
                        {navigation.map((item, index) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                        'flex items-baseline gap-3 border-b border-white/5 py-3.5 font-mono text-sm',
                                        active === item.id
                                            ? 'text-acid'
                                            : 'text-white/70',
                                    )}
                                >
                                    <span className="text-xs text-white/25">
                                        0{index}
                                    </span>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}
