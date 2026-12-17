import { ArrowRight, Code2, Download, GraduationCap, Rocket, Star, Users } from 'lucide-react';
import { hero, profile } from '../lib/content';
import { Counter, Reveal, isSet } from './ui';

const avatarIcons = [Code2, Users, GraduationCap, Rocket];
const avatarTints = ['from-sky-400 to-blue-600', 'from-indigo-400 to-indigo-600', 'from-cyan-400 to-sky-600', 'from-violet-400 to-indigo-600'];

export default function Hero() {
    const resume = isSet(profile.resumeUrl) ? profile.resumeUrl : null;

    return (
        <section id="top" className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
            <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

            <div className="page relative text-center">
                <Reveal>
                    <span className="kicker">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        {hero.badge}
                    </span>
                </Reveal>

                <Reveal delay={80}>
                    <h1 className="mx-auto mt-7 max-w-5xl text-[2.35rem] leading-[1.08] sm:text-6xl lg:text-[4.4rem]">
                        {hero.headline}
                    </h1>
                </Reveal>

                <Reveal delay={160}>
                    <p className="mx-auto mt-6 max-w-2xl text-base text-muted sm:text-lg">{hero.sub}</p>
                </Reveal>

                <Reveal delay={240} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <a href="#projects" className="btn-primary group w-full sm:w-auto">
                        View Projects
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                    <a
                        href={resume || '#contact'}
                        {...(resume ? { download: true } : {})}
                        className="btn-outline w-full sm:w-auto"
                        title={resume ? undefined : 'Add your résumé URL in lib/content.js'}
                    >
                        <Download className="h-4 w-4" />
                        Download Resume
                    </a>
                </Reveal>

                {/* Trust & metric strip */}
                <Reveal delay={320} className="card mx-auto mt-16 max-w-5xl p-5 text-left sm:p-6">
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_2fr]">
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-2.5">
                                {avatarIcons.map((Icon, i) => (
                                    <span
                                        key={i}
                                        className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${avatarTints[i]} ring-2 ring-surface`}
                                        aria-hidden="true"
                                    >
                                        <Icon className="h-4 w-4 text-white" />
                                    </span>
                                ))}
                            </div>
                            <div>
                                <p className="text-sm font-semibold leading-snug text-white">{hero.trust.label}</p>
                                {hero.trust.rating && (
                                    <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 px-2 py-0.5 text-xs font-bold text-amber-300">
                                        <Star className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
                                        {hero.trust.rating} rating
                                    </p>
                                )}
                            </div>
                        </div>

                        <dl className="grid grid-cols-3 divide-x divide-line">
                            {hero.stats.map((s) => (
                                <div key={s.label} className="flex flex-col-reverse px-3 text-center first:pl-0 sm:px-5">
                                    <dt className="mt-1 text-[0.7rem] leading-snug text-muted sm:text-xs">{s.label}</dt>
                                    <dd className="font-mono text-2xl font-bold text-white sm:text-[2rem]">
                                        <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
