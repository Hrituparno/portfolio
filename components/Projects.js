import { ArrowUpRight, Check, Github } from 'lucide-react';
import Reveal, { SectionHeader } from './Reveal';
import { profile, projects } from '../lib/content';

function ProjectLinks({ project }) {
    if (!project.demoUrl && !project.codeUrl) return null;
    return (
        <div className="flex flex-wrap gap-3">
            {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary py-2.5">
                    Live demo <ArrowUpRight className="h-4 w-4" />
                </a>
            )}
            {project.codeUrl && (
                <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost py-2.5">
                    <Github className="h-4 w-4" /> Code
                </a>
            )}
        </div>
    );
}

function ProjectCard({ project }) {
    const { featured } = project;
    return (
        <article className={`card card-hover flex h-full flex-col ${featured ? 'lg:p-10' : ''}`}>
            <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">{project.type}</span>
                {featured && <span className="chip border-accent/30 text-accent">Flagship</span>}
            </div>
            <h3 className={`mt-3 font-semibold ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{project.name}</h3>

            <div className={`mt-6 grid grid-cols-1 gap-6 ${featured ? 'lg:grid-cols-2 lg:gap-12' : ''}`}>
                <div className="space-y-5">
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">The problem</h4>
                        <p className="mt-1.5 text-slate-300">{project.problem}</p>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">What I built</h4>
                        <p className="mt-1.5 text-slate-300">{project.built}</p>
                    </div>
                </div>

                <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Outcome</h4>
                    <ul className="mt-2.5 space-y-2.5">
                        {project.outcomes.map((o) => (
                            <li key={o} className="flex gap-3 text-slate-200">
                                <Check className="mt-1 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
                                <span>{o}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-auto pt-8">
                <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                    {project.stack.map((s) => (
                        <li key={s} className="chip">{s}</li>
                    ))}
                </ul>
                <div className="mt-6">
                    <ProjectLinks project={project} />
                </div>
            </div>
        </article>
    );
}

export default function Projects() {
    const [featured, ...rest] = projects;
    return (
        <section id="projects" className="section border-t border-white/[0.05]">
            <div className="container-page">
                <SectionHeader
                    eyebrow="Selected work"
                    title="Projects I’ve shipped"
                    lede="Each one starts with a real problem and ends deployed: the problem, what I built, and what it does."
                />

                <div className="grid grid-cols-1 gap-6">
                    <Reveal>
                        <ProjectCard project={featured} />
                    </Reveal>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {rest.map((p, i) => (
                            <Reveal key={p.name} delay={i * 0.08}>
                                <ProjectCard project={p} />
                            </Reveal>
                        ))}
                    </div>
                </div>

                <Reveal className="mt-10">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white">
                        More on GitHub
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </Reveal>
            </div>
        </section>
    );
}
