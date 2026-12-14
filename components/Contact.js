import { useState } from 'react';
import { profile } from '../lib/content';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [copied, setCopied] = useState(false);

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    // No backend needed: opens the visitor's mail app with the message filled in.
    const onSubmit = (e) => {
        e.preventDefault();
        const subject = `Hello from ${form.name}`;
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
        <section id="contact" className="bg-ink text-white">
            <div className="page margin-grid py-20 sm:py-28">
                <h2 className="margin-head text-white">Contact</h2>

                <div className="min-w-0">
                    <p className="max-w-[18ch] font-display text-[clamp(2.2rem,5vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                        Hiring for an applied AI role? I’d like to hear about it.
                    </p>

                    <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-3">
                        <a
                            href={`mailto:${profile.email}`}
                            className="break-all font-display text-[clamp(1.15rem,2.6vw,1.6rem)] font-semibold underline decoration-marker decoration-[3px] underline-offset-[6px] hover:text-marker"
                        >
                            {profile.email}
                        </a>
                        <button type="button" onClick={copyEmail} className="font-display text-sm text-white/70 underline underline-offset-4 hover:text-white">
                            {copied ? 'Copied' : 'Copy address'}
                        </button>
                        <span className="sr-only" aria-live="polite">{copied ? 'Email address copied' : ''}</span>
                    </div>

                    <form onSubmit={onSubmit} className="mt-14 max-w-[40rem] space-y-5">
                        <p className="font-display text-white/70">Or write it here. It opens your email app with the message ready to send.</p>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <label className="block">
                                <span className="mb-2 block font-display text-sm font-medium">Your name</span>
                                <input name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} className="field" />
                            </label>
                            <label className="block">
                                <span className="mb-2 block font-display text-sm font-medium">Your email</span>
                                <input name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} className="field" />
                            </label>
                        </div>
                        <label className="block">
                            <span className="mb-2 block font-display text-sm font-medium">Message</span>
                            <textarea name="message" rows={5} required value={form.message} onChange={onChange} className="field resize-y" placeholder="The role, the team, or the problem you’re working on" />
                        </label>
                        <button type="submit" className="inline-flex items-center rounded-full bg-marker px-6 py-3 font-display font-bold text-ink transition-colors hover:bg-white">
                            Write the email
                        </button>
                    </form>
                </div>
            </div>

            <footer className="border-t border-white/15">
                <div className="page flex flex-col gap-3 py-8 font-display text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} {profile.name}</p>
                    <div className="flex gap-6">
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
                        <a href="#top" className="hover:text-white">Back to top</a>
                    </div>
                </div>
            </footer>
        </section>
    );
}
