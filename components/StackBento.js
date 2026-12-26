import { ArrowRight, CheckCircle2, Lock, Server, Boxes } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Reveal, SectionHeading } from './ui';

// Small illustrations at the top of each bento card
function CodeVisual() {
    return (
        <div className="rounded-xl border border-line bg-canvas/80 p-4 font-mono text-[0.72rem] leading-6">
            <div className="mb-2 flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <p><span className="text-indigo-300">@app.get</span><span className="text-slate-400">(</span><span className="text-emerald-300">"/recommend/{'{'}user_id{'}'}"</span><span className="text-slate-400">)</span></p>
            <p><span className="text-sky-300">async def</span> <span className="text-amber-200">recommend</span><span className="text-slate-400">(</span>user_id: <span className="text-white">int</span><span className="text-slate-400">):</span></p>
            <p className="pl-4"><span className="text-sky-300">return await</span> ranker.<span className="text-amber-200">top_k</span>(user_id, k=<span className="text-amber-200">20</span>)</p>
            <p><span className="caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-brand" aria-hidden="true" /></p>
        </div>
    );
}

function PipelineVisual() {
    const steps = ['Build', 'Test', 'Docker', 'Deploy'];
    return (
        <div className="rounded-xl border border-line bg-canvas/80 p-4">
            <div className="relative mx-3 mb-3 mt-2 h-px bg-line">
                <span className="travel absolute -top-[5px] h-[11px] w-[11px] -translate-x-1/2 rounded-full bg-brand shadow-[0_0_14px_rgba(59,130,246,0.9)]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
                {steps.map((s) => (
                    <div key={s} className="rounded-lg border border-line bg-raised px-1 py-2">
                        <CheckCircle2 className="mx-auto h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <p className="mt-1 font-mono text-[0.68rem] text-slate-300">{s}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function BrowserVisual() {
    return (
        <div className="overflow-hidden rounded-xl border border-line bg-canvas/80">
            <div className="flex items-center gap-2 border-b border-line px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-slate-600" />
                <span className="h-2 w-2 rounded-full bg-slate-600" />
                <span className="ml-2 h-4 flex-1 rounded bg-raised" />
            </div>
            <div className="grid grid-cols-[1fr_2fr] gap-2 p-3" aria-hidden="true">
                <div className="space-y-1.5">
                    <div className="h-2 rounded bg-brand/60" />
                    <div className="h-2 w-3/4 rounded bg-raised" />
                    <div className="h-2 w-2/3 rounded bg-raised" />
                </div>
                <div className="space-y-2">
                    <div className="h-10 rounded-md bg-gradient-to-r from-brand/30 to-brand-indigo/30" />
                    <div className="grid grid-cols-3 gap-1.5">
                        <div className="h-6 rounded bg-raised" />
                        <div className="h-6 rounded bg-raised" />
                        <div className="h-6 rounded bg-raised" />
                    </div>
                </div>
            </div>
        </div>
    );
}

const visuals = { code: CodeVisual, pipeline: PipelineVisual, browser: BrowserVisual };

export default function StackBento() {
    const { stack, ui } = useContent();
    const { highlight } = stack;
    return (
        <section id="expertise" className="section">
            <div className="page">
                <SectionHeading kicker={ui.kickers.stack} title={stack.title} lede={stack.lede} center />

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {stack.cards.map((c, i) => {
                        const Visual = visuals[c.visual];
                        return (
                            <Reveal key={c.title} delay={i * 90} className="card card-lift card-glow flex flex-col p-5 sm:p-6">
                                {Visual && <div className="print:hidden"><Visual /></div>}
                                <h3 className="mt-6 text-xl">{c.title}</h3>
                                <p className="mt-2 text-sm text-muted">{c.text}</p>
                                <ul className="mt-5 flex flex-wrap gap-2" aria-label={ui.tools}>
                                    {c.tags.map((t) => (
                                        <li key={t} className="pill">{t}</li>
                                    ))}
                                </ul>
                            </Reveal>
                        );
                    })}
                </div>

                {/* Wide split highlight card */}
                <Reveal className="card card-lift card-glow mt-5 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="p-7 sm:p-10">
                            <h3 className="text-2xl leading-tight sm:text-[2rem]">{highlight.title}</h3>
                            <p className="mt-4 text-muted">{highlight.text}</p>
                            <ul className="mt-6 space-y-3">
                                {highlight.points.map((p) => (
                                    <li key={p} className="flex items-center gap-3 text-sm font-medium text-slate-200">
                                        <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-brand" aria-hidden="true" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            <a href={highlight.cta.href} className="btn-primary group mt-8">
                                {highlight.cta.label}
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </a>
                        </div>

                        {/* Architecture diagram */}
                        <div className="relative flex items-center justify-center border-t border-line bg-canvas/60 print:hidden p-7 sm:p-10 lg:border-l lg:border-t-0" aria-hidden="true">
                            <div className="grid-bg absolute inset-0 opacity-60" />
                            <div className="relative w-full max-w-sm space-y-3 font-mono text-xs">
                                <div className="mx-auto w-2/3 rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-center text-brand-soft">
                                    Client · Next.js
                                </div>
                                <div className="mx-auto h-5 w-px bg-brand/40" />
                                <div className="flex items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-white">
                                    <Lock className="h-3.5 w-3.5 text-amber-300" /> REST API + rate limiting
                                </div>
                                <div className="mx-auto h-5 w-px bg-brand/40" />
                                <div className="grid grid-cols-3 gap-2">
                                    {['Search', 'LLM', 'Recs'].map((s) => (
                                        <div key={s} className="rounded-xl border border-line bg-surface px-2 py-3 text-center text-slate-200">
                                            <Server className="mx-auto mb-1 h-3.5 w-3.5 text-brand-soft" />
                                            {s}
                                        </div>
                                    ))}
                                </div>
                                <div className="mx-auto h-5 w-px bg-brand/40" />
                                <div className="mx-auto flex w-2/3 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-slate-200">
                                    <Boxes className="h-3.5 w-3.5 text-indigo-300" /> PostgreSQL + Redis
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
