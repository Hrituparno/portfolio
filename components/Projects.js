import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Reveal, SectionHeading, isSet } from './ui';
import { useDemoStatus } from '../lib/useDemoStatus';

const dotStyle = {
    checking: 'bg-emerald-400',
    ready: 'bg-emerald-400',
    waking: 'bg-amber-400 animate-pulse motion-reduce:animate-none',
    down: 'bg-slate-500',
};
const textStyle = { checking: 'text-emerald-300', ready: 'text-emerald-300', waking: 'text-amber-300', down: 'text-slate-400' };

function ProjectCard({ p, delay, wide, status }) {
    const { ui, caseStudyIds = [] } = useContent();
    const hasCaseStudy = caseStudyIds.includes(p.id);
    const demo = isSet(p.demoUrl) ? p.demoUrl : null;
    const code = isSet(p.codeUrl) ? p.codeUrl : null;
    const placeholder = /^\[/.test(p.name);

    return (
        <Reveal
            as="article"
            id={`project-${p.id}`}
            delay={delay}
            className={`card card-lift card-glow group flex flex-col overflow-hidden p-6 sm:p-8 ${placeholder ? 'border-dashed' : ''} ${wide ? 'md:col-span-2' : ''}`}
        >
            {p.image && (
                <div className="-mx-6 -mt-6 mb-6 overflow-hidden rounded-t-2xl border-b border-line bg-canvas sm:-mx-8 sm:-mt-8">
                    <img
                        src={p.image}
                        alt={`${ui.screenshotOf} ${p.name}`}
                        width="1280"
                        height="800"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                </div>
            )}

            <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-bold text-brand-soft">{p.category}</span>
                {demo && (
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${textStyle[status || 'checking']}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${dotStyle[status || 'checking']}`} aria-hidden="true" />
                        {ui.status[status || 'checking']}
                    </span>
                )}
            </div>

            <h3 className="mt-5 text-2xl sm:text-[1.75rem]">{p.name}</h3>
            <p className="mt-3 flex-1 text-[0.95rem] text-muted">{p.summary}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label={ui.techStack}>
                {p.stack.map((s) => (
                    <li key={s} className="pill">{s}</li>
                ))}
            </ul>

            {demo && p.demoNote && (
                <p className="mt-5 text-xs text-slate-400">{p.demoNote}</p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                {demo ? (
                    <a href={demo} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5">
                        {ui.liveDemo} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">: {p.name} {ui.newTab}</span>
                    </a>
                ) : null}
                {code ? (
                    <a href={code} target="_blank" rel="noopener noreferrer" className="btn-outline px-5 py-2.5">
                        <Github className="h-4 w-4" aria-hidden="true" /> {ui.githubRepo} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">: {p.name} {ui.newTab}</span>
                    </a>
                ) : (
                    !placeholder && <span className="text-sm text-slate-400">{ui.privateRepo}</span>
                )}
                {hasCaseStudy && (
                    <Link href={`/projects/${p.id}`} className="ml-auto inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-brand-soft hover:text-white">
                        {ui.caseStudy.read} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        <span className="sr-only">: {p.name}</span>
                    </Link>
                )}
            </div>
        </Reveal>
    );
}

export default function Projects() {
    const { profile, projects, ui } = useContent();
    const demos = projects.items.map((p) => p.demoUrl).filter(isSet);
    const status = useDemoStatus(demos);
    return (
        <section id="projects" className="section">
            <div className="page">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <SectionHeading kicker={ui.kickers.projects} title={projects.title} />
                    <Reveal className="-mt-6 mb-10 md:mt-0 md:mb-14">
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-outline whitespace-nowrap">
                            <Github className="h-4 w-4" aria-hidden="true" /> {ui.allRepos}
                        </a>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {projects.items.map((p, i) => (
                        <ProjectCard
                            key={p.id}
                            p={p}
                            status={status[p.demoUrl]}
                            delay={(i % 2) * 100}
                            wide={projects.items.length % 2 === 1 && i === projects.items.length - 1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
