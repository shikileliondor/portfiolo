import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Reveal({
    children,
    className,
    delay = 0,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function SectionLabel({
    index,
    children,
}: {
    index: string;
    children: ReactNode;
}) {
    return (
        <p className="font-mono text-xs tracking-wide text-acid">
            <span className="text-white/30">//</span> {index}
            <span className="text-white/30"> · </span>
            {children}
        </p>
    );
}

export function Tag({ children }: { children: ReactNode }) {
    return (
        <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-white/60">
            {children}
        </span>
    );
}

export function WindowChrome({
    title,
    className,
    children,
}: {
    title: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div
            className={cn(
                'overflow-hidden rounded-xl border border-white/10 bg-panel shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]',
                className,
            )}
        >
            <div className="flex h-9 items-center gap-1.5 border-b border-white/10 bg-panel-2 px-3.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="mx-auto truncate pr-10 font-mono text-[11px] text-white/40">
                    {title}
                </span>
            </div>
            {children}
        </div>
    );
}
