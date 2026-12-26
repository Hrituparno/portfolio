import { ArrowUpRight, Layers, LayoutTemplate, Server, ShieldCheck, Sparkles } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Reveal, SectionHeading } from './ui';

const icons = { server: Server, sparkles: Sparkles, layout: LayoutTemplate, layers: Layers, shield: ShieldCheck };

// Asymmetric bento on desktop: two wide cards on top, three below.
const spans = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2'];

export default function Services() {
    const { services, ui } = useContent();
    return (
        <section aria-labelledby="services-title" className="section pt-4 sm:pt-8">
            <div className="page">
                <SectionHeading kicker={ui.kickers.services} title={<span id="services-title">{services.title}</span>} />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
                    {services.items.map((s, i) => {
                        const Icon = icons[s.icon] || Server;
                        return (
                            <Reveal
                                key={s.title}
                                delay={(i % 3) * 90}
                                className={`card card-lift card-glow group flex flex-col p-6 sm:p-7 ${spans[i] || 'lg:col-span-2'} ${i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
                            >
                                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand/25 bg-gradient-to-br from-brand/20 to-brand-indigo/20 text-brand-soft transition-colors group-hover:text-white">
                                    <Icon className="h-6 w-6" aria-hidden="true" />
                                </span>
                                <h3 className="mt-6 text-xl">{s.title}</h3>
                                <p className="mt-2 flex-1 text-sm text-muted">{s.text}</p>
                                <a href={s.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-soft hover:text-white">
                                    {ui.viewDetails}
                                    <span className="sr-only">: {s.title}</span>
                                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                </a>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
