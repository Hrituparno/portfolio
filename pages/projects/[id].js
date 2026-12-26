import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from 'lucide-react';
import Layout from '../../components/Layout';
import { isSet } from '../../components/ui';
import { useContent, useSectionHref } from '../../lib/i18n';

// One case study per live project: problem → how it works → decisions → results.
// Text lives in lib/case-studies*.js; figures come from each project's README.

function Section({ id, title, children }) {
    return (
        <section aria-labelledby={id} className="grid grid-cols-1 gap-4 border-t border-line py-12 sm:py-14 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10">
            <h2 id={id} className="text-xl leading-snug sm:text-2xl md:sticky md:top-28 md:self-start">
                {title}
            </h2>
            <div className="min-w-0">{children}</div>
        </section>
    );
}

export default function CaseStudy({ project: p, study: s, previous, next }) {
    const { ui } = useContent();
    const t = ui.caseStudy;
    const sectionHref = useSectionHref();
    const demo = isSet(p.demoUrl) ? p.demoUrl : null;
    const code = isSet(p.codeUrl) ? p.codeUrl : null;

    return (
        <Layout title={p.name} description={s.tagline} path={`/projects/${p.id}`}>
            <article className="page pb-20 pt-28 sm:pt-36">
                <a href={sectionHref('#projects')} className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-white print:hidden">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.allProjects}
                </a>

                {/* Header */}
                <header className="mt-8 max-w-3xl">
                    <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-bold text-brand-soft">{p.category}</span>
                    <h1 className="mt-5 text-[2rem] leading-[1.1] [word-break:auto-phrase] sm:text-6xl">{p.name}</h1>
                    <p className="mt-5 text-lg text-slate-300 [word-break:auto-phrase] sm:text-xl">{s.tagline}</p>
                    <p className="mt-4 text-sm text-muted">
                        <span className="font-semibold text-slate-200">{t.role}:</span> {s.role}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        {demo && (
                            <a href={demo} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5">
                                {ui.liveDemo} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                <span className="sr-only">: {p.name} {ui.newTab}</span>
                            </a>
                        )}
                        {code ? (
                            <a href={code} target="_blank" rel="noopener noreferrer" className="btn-outline px-5 py-2.5">
                                <Github className="h-4 w-4" aria-hidden="true" /> {ui.githubRepo} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                <span className="sr-only">: {p.name} {ui.newTab}</span>
                            </a>
                        ) : (
                            <span className="text-sm text-slate-400">{ui.privateRepo}</span>
                        )}
                    </div>
                    {demo && p.demoNote && <p className="mt-4 text-xs text-slate-400">{p.demoNote}</p>}

                    <ul className="mt-8 flex flex-wrap gap-2" aria-label={ui.techStack}>
                        {p.stack.map((x) => (
                            <li key={x} className="pill">{x}</li>
                        ))}
                    </ul>
                </header>

                {/* At a glance: the four numbers a reviewer looks for first */}
                <section aria-labelledby="glance" className="mt-14">
                    <h2 id="glance" className="sr-only">{t.atAGlance}</h2>
                    <dl className="grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface/80 sm:grid-cols-2 lg:grid-cols-4">
                        {s.glance.map((g, i) => (
                            <div
                                key={g.label}
                                className={`flex flex-col-reverse justify-end gap-2 p-6 ${i > 0 ? 'border-t border-line' : ''} sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:border-t-0 lg:[&:not(:first-child)]:border-l`}
                            >
                                <dt className="text-sm text-muted">{g.label}</dt>
                                <dd className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{g.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <div className="mt-16">
                    <Section id="problem" title={t.problem}>
                        <div className="max-w-2xl space-y-4 text-[1.05rem] leading-relaxed text-slate-300">
                            {s.problem.map((para) => (
                                <p key={para.slice(0, 40)}>{para}</p>
                            ))}
                        </div>
                    </Section>

                    {/* The pipeline is a real sequence, so the steps are numbered */}
                    <Section id="how" title={t.how}>
                        <ol className="grid grid-cols-1 gap-3 lg:grid-cols-5 lg:gap-0">
                            {s.flow.map((step, i) => (
                                <li key={step.label} className="relative flex lg:pr-6">
                                    <div className="flex w-full gap-4 rounded-2xl border border-line bg-surface/80 p-5 lg:flex-col lg:gap-3">
                                        <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand/15 font-mono text-sm font-bold text-brand-soft" aria-hidden="true">
                                            {i + 1}
                                        </span>
                                        <div>
                                            <h3 className="text-base font-bold text-white">{step.label}</h3>
                                            <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.detail}</p>
                                        </div>
                                    </div>
                                    {i < s.flow.length - 1 && (
                                        <ArrowRight className="absolute right-0.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-brand lg:block" aria-hidden="true" />
                                    )}
                                </li>
                            ))}
                        </ol>
                    </Section>

                    <Section id="decisions" title={t.decisions}>
                        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                            {s.decisions.map((d) => (
                                <div key={d.title} className="rounded-2xl border border-line bg-surface/80 p-6">
                                    <h3 className="text-lg font-bold leading-snug text-white">{d.title}</h3>
                                    <dl className="mt-4 space-y-4 text-sm leading-relaxed">
                                        <div>
                                            <dt className="font-semibold text-brand-soft">{t.why}</dt>
                                            <dd className="mt-1 text-slate-300">{d.why}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-amber-300">{t.tradeoff}</dt>
                                            <dd className="mt-1 text-slate-300">{d.tradeoff}</dd>
                                        </div>
                                    </dl>
                                </div>
                            ))}
                        </div>
                    </Section>

                    <Section id="results" title={t.results}>
                        <ul className="max-w-2xl space-y-4">
                            {s.results.map((r) => (
                                <li key={r.slice(0, 40)} className="flex gap-3 text-[1.02rem] leading-relaxed text-slate-300">
                                    <Check className="mt-1 h-5 w-5 flex-none text-emerald-400" aria-hidden="true" />
                                    <span>{r}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 max-w-2xl rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-5">
                            <h3 className="text-sm font-bold text-amber-200">{t.caveat}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.caveat}</p>
                        </div>
                    </Section>

                    <Section id="next" title={t.next}>
                        <ul className="max-w-2xl list-disc space-y-2.5 pl-5 text-[1.02rem] leading-relaxed text-slate-300 marker:text-brand">
                            {s.next.map((n) => (
                                <li key={n}>{n}</li>
                            ))}
                        </ul>
                        <p className="mt-8 text-sm text-muted">
                            {t.source}{' '}
                            {code && (
                                <a href={`${code}#readme`} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-soft underline-offset-4 hover:underline">
                                    {t.readSource}
                                    <span className="sr-only"> {ui.newTab}</span>
                                </a>
                            )}
                        </p>
                    </Section>
                </div>

                {/* Previous / next case study */}
                <nav aria-label={t.allProjects} className="mt-4 grid grid-cols-1 gap-4 border-t border-line pt-10 sm:grid-cols-2 print:hidden">
                    {previous ? (
                        <Link href={`/projects/${previous.id}`} className="card card-lift flex flex-col gap-1 p-5">
                            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> {t.previous}
                            </span>
                            <span className="font-bold text-white">{previous.name}</span>
                        </Link>
                    ) : (
                        <span className="hidden sm:block" />
                    )}
                    {next && (
                        <Link href={`/projects/${next.id}`} className="card card-lift flex flex-col items-end gap-1 p-5 text-right">
                            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                                {t.nextStudy} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span className="font-bold text-white">{next.name}</span>
                        </Link>
                    )}
                </nav>
            </article>
        </Layout>
    );
}

export { caseStudyPaths as getStaticPaths, caseStudyProps as getStaticProps } from '../../lib/content-server';
