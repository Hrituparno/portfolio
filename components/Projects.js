import Section from './Section';
import { profile, projects } from '../lib/content';

function Project({ project, flagship }) {
    return (
        <article className={flagship ? 'pb-14' : 'border-t border-rule py-14'}>
            <h3 className={`font-extrabold leading-[1] tracking-[-0.03em] ${flagship ? 'text-[clamp(2.5rem,5.5vw,4.25rem)]' : 'text-[clamp(2rem,4vw,2.75rem)]'}`}>
                {project.name}
            </h3>
            <p className="mt-3 max-w-prose text-xl italic text-muted">{project.oneLiner}</p>

            <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
                <div className="max-w-prose space-y-4">
                    <p>
                        <span className="font-display font-bold">The problem. </span>
                        {project.problem}
                    </p>
                    <p>
                        <span className="font-display font-bold">What I built. </span>
                        {project.built}
                    </p>
                </div>

                <div>
                    <h4 className="font-display text-base font-bold">What came of it</h4>
                    <ul className="mt-3 space-y-3">
                        {project.outcomes.map((o) => (
                            <li key={o} className="relative pl-6">
                                <span className="absolute left-0 top-[0.7em] h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
                                {o}
                            </li>
                        ))}
                    </ul>
                    <p className="note mt-6">Built with {project.stack.join(', ')}</p>
                </div>
            </div>

            {(project.demoUrl || project.codeUrl) && (
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                    {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-solid">
                            Open {project.name}
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    )}
                    {project.codeUrl && (
                        <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="link">
                            Read the code
                            <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                        </a>
                    )}
                </div>
            )}
        </article>
    );
}

export default function Projects() {
    const live = projects.filter((p) => p.demoUrl).length;
    return (
        <Section
            id="projects"
            title="Projects"
            notes={
                <>
                    <p>{projects.length} projects, {live} live to try.</p>
                    <p className="mt-2">
                        More on{' '}
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-cobalt">
                            GitHub
                        </a>
                        .
                    </p>
                </>
            }
        >
            {projects.map((p, i) => (
                <Project key={p.name} project={p} flagship={i === 0} />
            ))}
        </Section>
    );
}
