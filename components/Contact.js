import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import Reveal, { SectionHeader } from './Reveal';
import { profile } from '../lib/content';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [copied, setCopied] = useState(false);

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    // No backend needed: opens the visitor's mail app with the message filled in,
    // so every message actually reaches the inbox.
    const onSubmit = (e) => {
        e.preventDefault();
        const subject = `Portfolio enquiry from ${form.name}`;
        const body = `${form.message}\n\n${form.name}\n${form.email}`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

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
        <section id="contact" className="section border-t border-white/[0.05]">
            <div className="container-page">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <SectionHeader
                            eyebrow="Contact"
                            title="Let’s build something useful"
                            lede="Hiring for an Applied AI or GenAI role, or want to talk about a project? I usually reply within a day."
                        />
                        <Reveal className="space-y-3">
                            <button
                                type="button"
                                onClick={copyEmail}
                                className="group flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-ink-900/70 px-5 py-4 text-left transition-colors hover:border-accent/50"
                            >
                                <span className="flex min-w-0 items-center gap-3">
                                    <Mail className="h-5 w-5 flex-shrink-0 text-accent" aria-hidden="true" />
                                    <span className="truncate text-slate-200">{profile.email}</span>
                                </span>
                                <span className="flex flex-shrink-0 items-center gap-1.5 text-xs text-slate-500 group-hover:text-slate-300" aria-live="polite">
                                    {copied ? <><Check className="h-4 w-4 text-accent" /> Copied</> : <><Copy className="h-4 w-4" /> Copy</>}
                                </span>
                            </button>
                            <div className="flex gap-3">
                                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                                    <Linkedin className="h-4 w-4" /> LinkedIn
                                </a>
                                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                                    <Github className="h-4 w-4" /> GitHub
                                </a>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.1}>
                        <form onSubmit={onSubmit} className="card space-y-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">Name</label>
                                    <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} className="field" placeholder="Your name" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">Email</label>
                                    <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} className="field" placeholder="you@company.com" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">Message</label>
                                <textarea id="message" name="message" rows={5} required value={form.message} onChange={onChange} className="field resize-y" placeholder="What are you working on?" />
                            </div>
                            <button type="submit" className="btn-primary w-full">
                                Send message <Send className="h-4 w-4" />
                            </button>
                            <p className="text-center text-xs text-slate-500">Opens your email app with the message ready to send.</p>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
