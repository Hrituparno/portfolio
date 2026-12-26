import { ArrowRight, Briefcase, CalendarCheck, Download, Github, Linkedin, MapPin, Plane, Sparkles } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Counter, isSet } from './ui';

// Hero entrance runs in CSS from the first paint (no waiting for JavaScript),
// so the headline and portrait show immediately. See .hero-in in globals.css.
function HeroIn({ delay = 0, className = '', children }) {
    return (
        <div className={`hero-in ${className}`} style={{ animationDelay: `${delay}ms` }}>
            {children}
        </div>
    );
}

const factIcons = [Briefcase, MapPin, Plane, CalendarCheck];

// Portrait: background-removed photo on a blue gradient panel, with two floating glass badges
function Portrait() {
    const { profile, ui } = useContent();
    return (
        <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-[19rem] lg:max-w-[24rem]">
            <div className="absolute -inset-6 rounded-full bg-brand/25 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#1E3A8A] via-[#1E2A5E] to-surface shadow-[0_30px_80px_-30px_rgba(59,130,246,0.6)]">
                <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
                <img
                    src={profile.cutout}
                    alt={`${ui.portraitOf} ${profile.name}`}
                    width="413"
                    height="531"
                    className="absolute inset-0 h-full w-full object-cover object-bottom"
                    fetchpriority="high"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-surface/90 to-transparent" aria-hidden="true" />
            </div>

            {/* Floating badges */}
            <div className="absolute -left-4 top-8 flex print:hidden items-center gap-2 rounded-2xl border border-white/10 bg-canvas/75 px-3 py-2 shadow-xl backdrop-blur-md sm:-left-10">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand/20 text-brand-soft">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-left leading-tight">
                    <span className="block text-[0.7rem] text-muted">{ui.focusLabel}</span>
                    <span className="block text-xs font-bold text-white">{ui.focusValue}</span>
                </span>
            </div>
            <div className="absolute -right-3 bottom-10 flex print:hidden items-center gap-2 rounded-2xl border border-white/10 bg-canvas/75 px-3 py-2 shadow-xl backdrop-blur-md sm:-right-8">
                <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-bold text-white">{ui.openToWork}</span>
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
    const { hero, profile, ui } = useContent();
    const resume = isSet(profile.resumeUrl) ? profile.resumeUrl : null;

    return (
        <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
            <div className="hero-glow pointer-events-none absolute inset-0 print:hidden" aria-hidden="true" />
            <div className="grid-bg pointer-events-none absolute inset-0 print:hidden" aria-hidden="true" />

            <div className="page relative">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
                    <HeroIn delay={60} className="lg:order-2">
                        <Portrait />
                    </HeroIn>

                    <div className="text-center lg:order-1 lg:text-left">
                        <HeroIn>
                            <span className="kicker">
                                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                                {hero.badge}
                            </span>
                        </HeroIn>

                        <HeroIn delay={80}>
                            <h1 className="mt-6 text-[2.2rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{hero.headline}</h1>
                        </HeroIn>

                        <HeroIn delay={160}>
                            <p className="mx-auto mt-6 max-w-xl text-base text-muted sm:text-lg lg:mx-0">
                                {ui.greeting} <span className="font-semibold text-white">{profile.name}</span>{ui.greetingSuffix} {hero.sub}
                            </p>
                        </HeroIn>

                        <HeroIn delay={240} className="mt-9 print:hidden flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                            <a href="#projects" className="btn-primary group w-full sm:w-auto">
                                {ui.viewProjects}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </a>
                            <a
                                href={resume || '#contact'}
                                {...(resume ? { download: true } : {})}
                                className="btn-outline w-full sm:w-auto"
                                title={resume ? undefined : 'Add your CV URL in lib/content.js'}
                            >
                                <Download className="h-4 w-4" />
                                {ui.downloadCv}
                                {ui.cvLanguageNote && <span className="font-medium text-muted">({ui.cvLanguageNote})</span>}
                            </a>
                        </HeroIn>

                        <HeroIn delay={300} className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand hover:text-white"
                            >
                                <Linkedin className="h-4 w-4 text-brand-soft" aria-hidden="true" /> LinkedIn
                                <span className="sr-only"> {ui.newTab}</span>
                            </a>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-brand hover:text-white"
                            >
                                <Github className="h-4 w-4 text-brand-soft" aria-hidden="true" /> GitHub
                                <span className="sr-only"> {ui.newTab}</span>
                            </a>
                        </HeroIn>
                    </div>
                </div>

                {/* Key facts + proof numbers */}
                <HeroIn delay={320} className="card mx-auto mt-16 p-5 sm:p-6">
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.35fr_2fr] lg:gap-8">
                        <ul className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2" aria-label={ui.keyFacts}>
                            {hero.facts.map((f, i) => {
                                const Icon = factIcons[i % factIcons.length];
                                return (
                                    <li key={f.label} className="flex items-start gap-3">
                                        <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand-soft">
                                            <Icon className="h-4 w-4" aria-hidden="true" />
                                        </span>
                                        <p>
                                            <span className="block text-xs text-muted">{f.label}</span>
                                            <span className="block text-sm font-semibold leading-snug text-white">{f.value}</span>
                                        </p>
                                    </li>
                                );
                            })}
                        </ul>

                        <dl className="grid grid-cols-3 divide-x divide-line border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                            {hero.stats.map((s) => (
                                <Stat key={s.label} s={s} />
                            ))}
                        </dl>
                    </div>
                </HeroIn>
            </div>
        </section>
    );
}
