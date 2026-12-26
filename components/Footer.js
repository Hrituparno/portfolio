import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { useContent, useSectionHref } from '../lib/i18n';
import { Monogram } from './ui';

export default function Footer() {
    const { navLinks, profile, ui } = useContent();
    const sectionHref = useSectionHref();
    const [copied, setCopied] = useState(false);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <footer id="contact" className="border-t border-line bg-[#080B13]">
            <div className="page grid grid-cols-1 gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
                <div>
                    <a href={sectionHref('#top')} className="inline-flex items-center gap-2.5">
                        <Monogram text={profile.monogram} />
                        <span className="font-bold text-white">{profile.name}</span>
                    </a>
                    <p className="mt-4 max-w-xs text-sm text-muted">
                        {profile.role}. {ui.footerTagline}
                    </p>
                </div>

                <nav aria-label={ui.navigate}>
                    <h2 className="text-sm font-bold tracking-normal">{ui.navigate}</h2>
                    <ul className="mt-4 grid grid-cols-2 gap-2 text-sm md:grid-cols-1">
                        {navLinks.map((l) => (
                            <li key={l.href}>
                                <a href={sectionHref(l.href)} className="text-muted hover:text-white">{l.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <h2 className="text-sm font-bold tracking-normal">{ui.getInTouch}</h2>
                    <div className="mt-4 flex items-center gap-2">
                        <a href={`mailto:${profile.email}`} className="inline-flex min-w-0 items-center gap-2 text-sm text-slate-200 hover:text-white">
                            <Mail className="h-4 w-4 flex-shrink-0 text-brand-soft" aria-hidden="true" />
                            <span className="truncate">{profile.email}</span>
                        </a>
                        <button type="button" onClick={copyEmail} className="rounded-md p-1.5 text-muted hover:bg-white/5 hover:text-white" aria-label={ui.copyEmail}>
                            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                        </button>
                        <span className="sr-only" aria-live="polite">{copied ? ui.emailCopied : ''}</span>
                    </div>
                    <div className="mt-5 flex gap-2">
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-brand hover:text-white">
                            <Github className="h-5 w-5" />
                        </a>
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-brand hover:text-white">
                            <Linkedin className="h-5 w-5" />
                        </a>
                    </div>
                </div>
            </div>
            <div className="border-t border-line">
                <div className="page flex flex-col gap-2 py-6 text-xs text-slate-400 sm:flex-row sm:justify-between">
                    <p>© {new Date().getFullYear()} {profile.name}. {ui.rights}</p>
                    <p>{ui.privacy}</p>
                </div>
            </div>
        </footer>
    );
}
