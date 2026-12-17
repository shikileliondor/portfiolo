import { Reveal } from '@/components/portfolio/reveal';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
    index: number;
    label: string;
    title: string;
    titleId: string;
    inverted?: boolean;
};

/** Section title with the "// 01 - Label" code-comment eyebrow. */
export function SectionHeading({
    index,
    label,
    title,
    titleId,
    inverted = false,
}: SectionHeadingProps) {
    const number = String(index).padStart(2, '0');

    return (
        <Reveal className="mb-12 flex flex-col items-center gap-4 text-center md:mb-16">
            <p
                className={cn(
                    'font-mono text-sm',
                    inverted ? 'text-white' : 'text-brand',
                )}
            >
                {`// ${number} - ${label}`}
            </p>
            <h2
                id={titleId}
                className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
            >
                {title}
            </h2>
            <span
                aria-hidden="true"
                className={cn(
                    'h-1 w-12 rounded-full',
                    inverted ? 'bg-white' : 'bg-brand',
                )}
            />
        </Reveal>
    );
}
