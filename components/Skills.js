import Reveal, { SectionHeader } from './Reveal';
import { skills } from '../lib/content';

export default function Skills() {
    return (
        <section id="skills" className="section border-t border-white/[0.05]">
            <div className="container-page">
                <SectionHeader eyebrow="Toolkit" title="What I build with" />

                <Reveal>
                    <dl className="divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-ink-900/60">
                        {skills.map((group) => (
                            <div key={group.title} className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-[11rem_1fr] sm:items-center sm:px-8">
                                <dt className="text-sm font-semibold text-slate-400">{group.title}</dt>
                                <dd className="flex flex-wrap gap-2">
                                    {group.items.map((s) => (
                                        <span key={s} className="chip text-slate-200">{s}</span>
                                    ))}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>
        </section>
    );
}
