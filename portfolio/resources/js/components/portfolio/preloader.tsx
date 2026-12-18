import { motion, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { profile } from '@/data/portfolio';
import { ui } from '@/data/ui';
import { useLocale } from '@/lib/i18n';

/** Shortest time the loading screen stays up, so the animation can play. */
const MIN_DURATION_MS = 1400;
/** Never wait longer than this for the fonts. */
const MAX_WAIT_MS = 3000;

const letterEase = [0.22, 1, 0.36, 1] as const;
const exitEase = [0.76, 0, 0.24, 1] as const;

const letters = profile.brand.split('').map((char, position) => ({
    char,
    id: `${position}-${char}`,
    delay: 0.1 + position * 0.07,
}));
const dotDelay = 0.1 + letters.length * 0.07 + 0.1;

type PreloaderProps = {
    /** Called once the page is ready to be shown. */
    onDone: () => void;
};

/**
 * White loading screen: "BEYAM" rises letter by letter, the red dot pops in,
 * a thin red bar fills, then the screen slides up to reveal the page.
 * Render it inside <AnimatePresence> so the slide-up can play.
 */
export function Preloader({ onDone }: PreloaderProps) {
    const { t } = useLocale();
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = 'hidden';

        let cancelled = false;
        const timers: number[] = [];
        const wait = (ms: number) =>
            new Promise<void>((resolve) => {
                timers.push(window.setTimeout(resolve, ms));
            });

        const minimum = wait(reduceMotion ? 300 : MIN_DURATION_MS);
        const fonts = Promise.race([
            document.fonts.ready.then(() => undefined),
            wait(MAX_WAIT_MS),
        ]);

        void Promise.all([minimum, fonts]).then(() => {
            if (!cancelled) {
                onDone();
            }
        });

        return () => {
            cancelled = true;
            timers.forEach((timer) => window.clearTimeout(timer));
            root.style.overflow = previousOverflow;
        };
    }, [onDone, reduceMotion]);

    return (
        <motion.div
            role="status"
            aria-live="polite"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.75, ease: exitEase }}
            className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-6 bg-white"
        >
            <span className="sr-only">{t(ui.loading)}</span>

            <p
                aria-hidden="true"
                className="flex font-heading text-6xl leading-none font-bold tracking-tight text-ink sm:text-8xl"
            >
                {letters.map((letter) => (
                    <span
                        key={letter.id}
                        className="inline-block overflow-hidden pb-2"
                    >
                        <motion.span
                            className="inline-block"
                            initial={{ y: '110%' }}
                            animate={{ y: 0 }}
                            transition={{
                                duration: 0.6,
                                delay: letter.delay,
                                ease: letterEase,
                            }}
                        >
                            {letter.char}
                        </motion.span>
                    </span>
                ))}
                <motion.span
                    className="inline-block origin-bottom text-brand"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        delay: dotDelay,
                        type: 'spring',
                        stiffness: 500,
                        damping: 18,
                    }}
                >
                    .
                </motion.span>
            </p>

            <div
                aria-hidden="true"
                className="h-0.5 w-32 overflow-hidden rounded-full bg-line sm:w-40"
            >
                <motion.div
                    className="h-full origin-left bg-brand"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                        duration: 1.2,
                        delay: 0.15,
                        ease: 'easeInOut',
                    }}
                />
            </div>
        </motion.div>
    );
}
