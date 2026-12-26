import { useState } from 'react';
import { Briefcase, Check, CheckCircle2, Copy, GraduationCap, MessageSquare } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Reveal, SectionHeading } from './ui';

// CV-style timeline: role, organisation, place and dates, readable at a glance
function Timeline() {
    const { experience, ui } = useContent();
    return (
        <div className="card p-6 sm:p-8">
            <h3 className="text-lg">{ui.timelineTitle}</h3>
            <ol className="mt-6 space-y-7 border-l border-line pl-6">
                {experience.map((e) => {
                    const Icon = e.kind === 'work' ? Briefcase : GraduationCap;
                    return (
                        <li key={e.role + e.org} className="relative">
                            <span className="absolute -left-[2.3rem] top-0 flex h-7 w-7 items-center justify-center rounded-full border border-line bg-canvas text-brand-soft">
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <p className="font-mono text-xs text-muted">{e.period}</p>
                            <h4 className="mt-1 text-base font-bold leading-snug">{e.role}</h4>
                            <p className="text-sm text-slate-300">
                                {e.org}
                                {e.place && <span className="text-muted">, {e.place}</span>}
                            </p>
                            {e.points && (
                                <ul className="mt-3 space-y-1.5">
                                    {e.points.map((p) => (
                                        <li key={p} className="relative pl-4 text-sm text-muted">
                                            <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

// For visitors without an email app (e.g. Gmail in a browser): the address, one tap to copy
function CopyEmail({ email, label, done }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {}
    };
    return (
        <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-slate-200 transition-colors hover:border-brand hover:text-white"
        >
            {copied ? <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" /> : <Copy className="h-4 w-4 text-brand-soft" aria-hidden="true" />}
            <span>{email}</span>
            <span className="sr-only">{copied ? done : label}</span>
            <span className="sr-only" aria-live="polite">{copied ? done : ''}</span>
        </button>
    );
}

export default function WorkEthic() {
    const { profile, workEthic, ui } = useContent();
    return (
        <section id="experience" className="section">
            <div className="page grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal className="order-2 min-w-0 lg:order-1">
                    <Timeline />
                </Reveal>

                <div className="order-1 lg:order-2 lg:pt-4">
                    <SectionHeading kicker={ui.kickers.howIWork} title={workEthic.title} lede={workEthic.lede} />
                    <ul className="-mt-4 space-y-5">
                        {workEthic.pillars.map((p, i) => (
                            <Reveal as="li" key={p.title} delay={i * 90} className="flex gap-4">
                                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-shrink-0 text-brand" aria-hidden="true" />
                                <div>
                                    <p className="font-bold text-white">{p.title}</p>
                                    <p className="mt-1 text-sm text-muted">{p.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </ul>
                    <Reveal delay={300} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <a href={`mailto:${profile.email}?subject=${encodeURIComponent(ui.mailSubject)}`} className="btn-primary">
                            <MessageSquare className="h-4 w-4" aria-hidden="true" />
                            {workEthic.cta}
                        </a>
                        <CopyEmail email={profile.email} label={ui.copyEmail} done={ui.emailCopied} />
                        <p className="w-full text-sm text-muted">{ui.basedIn} {profile.location}, {profile.timezone}</p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
