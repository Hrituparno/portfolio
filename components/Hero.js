import { profile } from '../lib/content';

// Highlighted phrases sweep in one after another on load.
const Hl = ({ delay, children }) => (
    <span className="hl" style={{ animationDelay: `${delay}s` }}>
        {children}
    </span>
);

export default function Hero() {
    return (
        <section id="top" className="pb-20 pt-28 sm:pb-28 sm:pt-36">
            <div className="page margin-grid gap-y-10">
                {/* Margin notes: real status, read at a glance */}
                <dl className="order-3 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-6 lg:order-none lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-3 lg:block lg:space-y-6 lg:border-t-0 lg:border-l-2 lg:border-l-cobalt lg:pl-5 lg:pt-0">
                    <div>
                        <dt className="note">Now</dt>
                        <dd className="mt-1 font-display text-[0.95rem] font-medium leading-snug">{profile.currently}</dd>
                    </div>
                    <div>
                        <dt className="note">Looking for</dt>
                        <dd className="mt-1 font-display text-[0.95rem] font-medium leading-snug">{profile.lookingFor}</dd>
                    </div>
                    <div className="col-span-2">
                        <dt className="note">Elsewhere</dt>
                        <dd className="mt-1 flex gap-4 font-display text-[0.95rem] font-medium">
                            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-cobalt">GitHub</a>
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="underline decoration-rule underline-offset-4 hover:decoration-cobalt">LinkedIn</a>
                            {profile.resumeUrl && (
                                <a href={profile.resumeUrl} className="underline decoration-rule underline-offset-4 hover:decoration-cobalt">Résumé</a>
                            )}
                        </dd>
                    </div>
                </dl>

                <h1 className="max-w-[13ch] text-[clamp(2.9rem,8vw,6.4rem)] font-extrabold leading-[0.94] tracking-[-0.035em] lg:col-start-2">
                    I read the paper, then I ship the product.
                </h1>

                <div className="lg:col-start-2">
                    <p className="max-w-prose text-[1.3rem] leading-[1.6] sm:text-[1.45rem]">
                        I’m {profile.name}, an applied AI engineer. I take ideas from AI research, like{' '}
                        <Hl delay={0.5}>retrieval and summarisation</Hl>, <Hl delay={0.9}>multi-step agents</Hl> and{' '}
                        <Hl delay={1.3}>transformer translation models</Hl>, and build them into products that are deployed and live.
                    </p>
                    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                        <a href="#projects" className="btn-solid">See the projects</a>
                        <a href="#contact" className="link">Email me</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
