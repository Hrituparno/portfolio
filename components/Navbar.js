import { useEffect, useState } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { navLinks, profile } from '../lib/content';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('');

    // Header background on scroll
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 12);
            if (window.scrollY < 300) setActive('');
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Highlight the section currently in view
    useEffect(() => {
        const ids = navLinks.map((l) => l.href.slice(1));
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
        if (!els.length) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(`#${e.target.id}`);
                });
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // Close the mobile menu on Escape and lock background scroll while it's open
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    const linkClass = (href) =>
        `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            active === href ? 'text-white' : 'text-slate-400 hover:text-white'
        }`;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || open ? 'border-b border-white/[0.06] bg-ink-950/85 backdrop-blur-md' : 'bg-transparent'
            }`}
        >
            <div className="container-page flex h-16 items-center justify-between">
                <a href="#top" className="font-display text-lg font-semibold text-white" onClick={() => setOpen(false)}>
                    Hrituparno<span className="text-accent">.</span>
                </a>

                <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
                    {navLinks.map((l) => (
                        <a key={l.href} href={l.href} className={linkClass(l.href)} aria-current={active === l.href ? 'true' : undefined}>
                            {l.label}
                        </a>
                    ))}
                    <span className="mx-3 h-5 w-px bg-white/10" aria-hidden="true" />
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 text-slate-400 hover:text-white">
                        <Github className="h-5 w-5" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 text-slate-400 hover:text-white">
                        <Linkedin className="h-5 w-5" />
                    </a>
                </nav>

                <button
                    type="button"
                    className="-mr-2 rounded-lg p-2 text-slate-200 md:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                >
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {open && (
                <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-4rem)] border-t border-white/[0.06] bg-ink-950 md:hidden">
                    <div className="container-page flex flex-col py-4">
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="border-b border-white/[0.06] py-4 font-display text-2xl text-slate-200 hover:text-accent"
                            >
                                {l.label}
                            </a>
                        ))}
                        <div className="mt-6 flex gap-3">
                            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                                <Github className="h-4 w-4" /> GitHub
                            </a>
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                                <Linkedin className="h-4 w-4" /> LinkedIn
                            </a>
                        </div>
                    </div>
                </nav>
            )}
        </header>
    );
}
