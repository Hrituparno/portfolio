import { FolderGit2, Gauge, Trophy } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Counter, Reveal } from './ui';

const icons = [FolderGit2, Gauge, Trophy];

export default function Impact() {
    const { impact } = useContent();
    return (
        <section aria-labelledby="impact-title" className="py-8 sm:py-12">
            <div className="page">
                <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-[#16213D] via-surface to-[#1A1B45] p-6 sm:p-10">
                    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-indigo/20 blur-3xl" aria-hidden="true" />
                    <h2 id="impact-title" className="relative text-center text-2xl sm:text-3xl">
                        {impact.title}
                    </h2>
                    <div className="relative mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
                        {impact.items.map((item, i) => {
                            const Icon = icons[i % icons.length];
                            return (
                                <div key={item.title} className="flex items-start gap-4 rounded-2xl bg-white/[0.02] p-4 md:rounded-none md:bg-transparent md:px-8 md:py-2">
                                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand-soft">
                                        <Icon className="h-5 w-5" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="font-mono text-4xl font-bold leading-none text-white sm:text-5xl">
                                            <Counter value={item.value} decimals={item.decimals} prefix={item.prefix} suffix={item.suffix} />
                                        </p>
                                        <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                                        <p className="mt-1 text-sm text-muted">{item.text}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
