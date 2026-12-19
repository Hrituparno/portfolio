import { ArrowRight, Code2, Download, Github, GraduationCap, Linkedin, Rocket, Sparkles, Star, Users } from 'lucide-react';
import { hero, profile } from '../lib/content';
import { Counter, Reveal, isSet } from './ui';

const avatarIcons = [Code2, Users, GraduationCap, Rocket];
const avatarTints = ['from-sky-400 to-blue-600', 'from-indigo-400 to-indigo-600', 'from-cyan-400 to-sky-600', 'from-violet-400 to-indigo-600'];

// Portrait: background-removed photo on a blue gradient panel, with two floating glass badges
function Portrait() {
    return (
        <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-[19rem] lg:max-w-[24rem]">
            <div className="absolute -inset-6 rounded-full bg-brand/25 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#1E3A8A] via-[#1E2A5E] to-surface shadow-[0_30px_80px_-30px_rgba(59,130,246,0.6)]">
                <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
                <img
                    src={profile.cutout}
                    alt={`Portrait of ${profile.name}`}
                    width="413"
                    height="531"
                    className="absolute inset-0 h-full w-full object-cover object-bottom"
                    fetchpriority="high"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-surface/90 to-transparent" aria-hidden="true" />
            </div>

            {/* Floating badges */}
            <div className="absolute -left-4 top-8 flex items-center gap-2 rounded-2xl border border-white/10 bg-canvas/75 px-3 py-2 shadow-xl backdrop-blur-md sm:-left-10">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand/20 text-brand-soft">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-left leading-tight">
                    <span className="block text-[0.7rem] text-muted">Focus</span>
                    <span className="block text-xs font-bold text-white">AI + Python Backend</span>
                </span>
            </div>
            <div className="absolute -right-3 bottom-10 flex items-center gap-2 rounded-2xl border border-white/10 bg-canvas/75 px-3 py-2 shadow-xl backdrop-blur-md sm:-right-8">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-bold text-white">Open to work</span>
            </div>
        </div>
    );
}

function Stat({ s }) {
    return (
        <div className="flex flex-col-reverse px-3 text-center first:pl-0 last:pr-0 sm:px-5">
            <dt className="mt-1 text-[0.7rem] leading-snug text-muted sm:text-xs">{s.label}</dt>
            <dd className="font-mono text-2xl font-bold text-white sm:text-[2rem]">
                {s.text ? s.text : <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />}
            </dd>
        </div>
    );
}

export default function Hero() {
    const resume = isSet(profile.resumeUrl) ? profile.resumeUrl : null;

    return (
        <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
            <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />

            <div className="page relative">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
                    <Reveal delay={60} className="lg:order-2">
                        <Portrait />
                    </Reveal>

                    <div className="text-center lg:order-1 lg:text-left">
                        <Reveal>
                            <span className="kicker">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                                {hero.badge}
                            </span>
                        </Reveal>

                        <Reveal delay={80}>
                            <h1 className="mt-6 text-[2.2rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{hero.headline}</h1>
                        </Reveal>

                        <Reveal delay={160}>
                            <p className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg lg:mx-0">
                                Hi, I’m <span className="font-semibold text-white">{profile.name}</span>. {hero.sub}
                            </p>
                        </Reveal>

                        <Reveal delay={240} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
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

                        <Reveal delay={300} className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand hover:text-white"
                            >
                                <Linkedin className="h-4 w-4 text-brand-soft" aria-hidden="true" /> LinkedIn
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand hover:text-white"
                            >
                                <Github className="h-4 w-4 text-brand-soft" aria-hidden="true" /> GitHub
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </Reveal>
                    </div>
                </div>

                {/* Trust & metric strip */}
                <Reveal delay={320} className="card mx-auto mt-16 p-5 sm:p-6">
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
                                <Stat key={s.label} s={s} />
                            ))}
                        </dl>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
