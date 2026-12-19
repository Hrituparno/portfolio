import { CheckCircle2, MessageSquare } from 'lucide-react';
import { experience, profile, workEthic } from '../lib/content';
import { Reveal, SectionHeading } from './ui';

// The "code card": experience written out as a typed object
function ExperienceCard() {
    return (
        <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-red-400/70" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/70" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-xs text-muted">experience.ts</span>
            </div>
            <div className="p-5 font-mono text-[0.8rem] leading-7 sm:p-6">
                <p>
                    <span className="text-sky-300">const</span> <span className="text-white">engineer</span> <span className="text-slate-400">=</span> {'{'}
                </p>
                <p className="pl-5">
                    <span className="text-indigo-300">name</span>: <span className="text-emerald-300">"{profile.name}"</span>,
                </p>
                <p className="pl-5">
                    <span className="text-indigo-300">based</span>: <span className="text-emerald-300">"{profile.location}"</span>,
                </p>
                <p className="pl-5">
                    <span className="text-indigo-300">focus</span>: [<span className="text-emerald-300">"AI engineering"</span>, <span className="text-emerald-300">"ML"</span>,{" "}
                    <span className="text-emerald-300">"Python backends"</span>],
                </p>
                <p className="pl-5"><span className="text-indigo-300">experience</span>: [</p>
                {/* Visible, readable list for screen readers too */}
                <ol className="pl-10 [overflow-wrap:anywhere]">
                    {experience.map((e) => (
                        <li key={e.role + e.org}>
                            <p>{'{'}</p>
                            <p className="pl-5"><span className="text-indigo-300">role</span>: <span className="text-emerald-300">"{e.role}"</span>,</p>
                            <p className="pl-5"><span className="text-indigo-300">at</span>: <span className="text-emerald-300">"{e.org}"</span>,</p>
                            <p className="pl-5"><span className="text-indigo-300">when</span>: <span className="text-amber-200">"{e.period}"</span>,</p>
                            <p>{'},'}</p>
                        </li>
                    ))}
                </ol>
                <p className="pl-5">],</p>
                <p className="pl-5">
                    <span className="text-indigo-300">openToWork</span>: <span className="text-sky-300">true</span>,
                </p>
                <p>{'};'}</p>
            </div>
        </div>
    );
}

export default function WorkEthic() {
    return (
        <section id="experience" className="section">
            <div className="page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className="order-2 min-w-0 lg:order-1">
                    <ExperienceCard />
                </Reveal>

                <div className="order-1 lg:order-2">
                    <SectionHeading kicker="How I work" title={workEthic.title} lede={workEthic.lede} />
                    <ul className="-mt-4 space-y-5">
                        {workEthic.pillars.map((p, i) => (
                            <Reveal as="li" key={p.title} delay={i * 90} className="flex gap-4">
                                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-brand" aria-hidden="true" />
                                <div>
                                    <p className="font-bold text-white">{p.title}</p>
                                    <p className="mt-1 text-sm text-muted">{p.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                    <Reveal delay={300}>
                        <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Let’s talk')}`} className="btn-primary mt-10">
                            <MessageSquare className="h-4 w-4" aria-hidden="true" />
                            {workEthic.cta}
                        </a>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
