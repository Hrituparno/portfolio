import Section from './Section';
import { education, experience } from '../lib/content';

function Entry({ period, title, org, children }) {
    return (
        <li className="grid grid-cols-1 gap-1 border-b border-rule py-6 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
            <p className="note pt-1">{period}</p>
            <div>
                <h4 className="text-xl font-bold leading-snug">{title}</h4>
                <p className="text-muted">{org}</p>
                {children}
            </div>
        </li>
    );
}

export default function Experience() {
    return (
        <Section id="experience" title="Experience">
            <div className="max-w-[46rem] space-y-14">
                <div>
                    <h3 className="mb-6 text-lg font-bold">Work</h3>
                    <ol>
                        {experience.map((e) => (
                            <Entry key={e.role} period={e.period} title={e.role} org={e.org}>
                                <ul className="mt-3 space-y-2">
                                    {e.points.map((p) => (
                                        <li key={p} className="relative pl-6">
                                            <span className="absolute left-0 top-[0.7em] h-2 w-2 rounded-full bg-cobalt" aria-hidden="true" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </Entry>
                        ))}
                    </ol>
                </div>
                <div>
                    <h3 className="mb-6 text-lg font-bold">Education</h3>
                    <ol>
                        {education.map((e) => (
                            <Entry key={e.degree} period={e.period} title={e.degree} org={e.org} />
                        ))}
                    </ol>
                </div>
            </div>
        </Section>
    );
}
