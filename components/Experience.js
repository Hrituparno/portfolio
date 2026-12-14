import { Briefcase, GraduationCap } from 'lucide-react';
import Reveal, { SectionHeader } from './Reveal';
import { education, experience } from '../lib/content';

function Timeline({ icon: Icon, label, items, render }) {
    return (
        <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" /> {label}
            </h3>
            <ol className="mt-6 space-y-8 border-l border-white/10 pl-6">
                {items.map((item) => (
                    <li key={item.role || item.degree} className="relative">
                        <span className="absolute -left-[1.86rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink-950" aria-hidden="true" />
                        {render(item)}
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default function Experience() {
    return (
        <section id="experience" className="section border-t border-white/[0.05]">
            <div className="container-page">
                <SectionHeader eyebrow="Background" title="Experience & education" />

                <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
                    <Reveal>
                        <Timeline
                            icon={Briefcase}
                            label="Experience"
                            items={experience}
                            render={(e) => (
                                <>
                                    <p className="font-mono text-xs text-slate-500">{e.period}</p>
                                    <h4 className="mt-1 font-display text-xl text-white">{e.role}</h4>
                                    <p className="text-accent">{e.org}</p>
                                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-300 marker:text-slate-600">
                                        {e.points.map((p) => (
                                            <li key={p}>{p}</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        />
                    </Reveal>
                    <Reveal delay={0.1}>
                        <Timeline
                            icon={GraduationCap}
                            label="Education"
                            items={education}
                            render={(e) => (
                                <>
                                    <p className="font-mono text-xs text-slate-500">{e.period}</p>
                                    <h4 className="mt-1 font-display text-xl text-white">{e.degree}</h4>
                                    <p className="text-slate-400">{e.org}</p>
                                </>
                            )}
                        />
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
