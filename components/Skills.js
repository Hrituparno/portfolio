import Section from './Section';
import { skills } from '../lib/content';

export default function Skills() {
    return (
        <Section id="toolkit" title="Toolkit" notes="What I reach for when building.">
            <dl className="max-w-[46rem]">
                {skills.map((g) => (
                    <div key={g.title} className="grid grid-cols-1 gap-1 border-b border-rule py-5 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                        <dt className="font-display font-bold">{g.title}</dt>
                        <dd className="text-[1.1rem]">{g.items.join(', ')}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
}
