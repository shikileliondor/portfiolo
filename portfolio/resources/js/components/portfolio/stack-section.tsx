import { Reveal, SectionLabel } from '@/components/portfolio/primitives';
import { tools } from '@/data/portfolio';

export function StackSection() {
    return (
        <section
            id="stack"
            className="scroll-mt-16 border-t border-white/10 px-5 py-24 sm:px-8 sm:py-32"
        >
            <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                    <SectionLabel index="03">technologies</SectionLabel>
                    <h2 className="mt-5 text-4xl leading-[1.05] font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
                        Un workflow <span className="text-acid">connecté.</span>
                    </h2>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-white/55">
                        Chaque outil trouve sa place dans un processus fluide,
                        du premier écran au produit livré.
                    </p>
                    <p className="mt-8 font-mono text-xs text-white/35">
                        {String(tools.length).padStart(2, '0')} outils · 01
                        système
                    </p>
                </Reveal>

                <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
                    {tools.map((tool, index) => {
                        const Icon = tool.icon;

                        return (
                            <li key={tool.name} className="bg-ink">
                                <Reveal
                                    delay={index * 0.05}
                                    className="group flex h-full flex-col justify-between gap-10 p-5 transition-colors hover:bg-panel sm:p-6"
                                >
                                    <div className="flex items-start justify-between">
                                        <Icon
                                            aria-hidden
                                            className="h-7 w-7 text-white/70 transition-colors group-hover:text-acid"
                                        />
                                        <span className="font-mono text-[10px] text-white/25">
                                            0{index + 1}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-medium text-fg">
                                            {tool.name}
                                        </p>
                                        <p className="mt-1 font-mono text-[11px] text-white/35">
                                            {tool.category}
                                        </p>
                                    </div>
                                </Reveal>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
