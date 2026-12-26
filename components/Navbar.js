import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { useContent, useSectionHref } from '../lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import { Monogram } from './ui';

export default function Navbar() {
    const { navLinks, profile, ui } = useContent();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('#top');
    const openedByKeyboard = useRef(false);
    const sectionHref = useSectionHref();
    // Only the home page has sections to highlight
    const onHome = useRouter().pathname === '/';

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 10);
            if (window.scrollY < 200) setActive('#top');
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Highlight the link for the section in view
    useEffect(() => {
        const els = navLinks.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean);
        const io = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
            { rootMargin: '-45% 0px -50% 0px' }
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = open ? 'hidden' : '';
        // Opened with the keyboard: move focus into the menu
        if (open && openedByKeyboard.current) document.querySelector('#mobile-menu a')?.focus();
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 print:hidden">
            <div
                className={`mx-auto flex h-16 max-w-page items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:px-5 ${
                    scrolled || open
                        ? 'border-line bg-canvas/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl'
                        : 'border-transparent bg-transparent'
                }`}
            >
                <a href={sectionHref('#top')} onClick={() => setOpen(false)} className="flex items-center gap-2.5" aria-label={`${profile.name}, ${ui.backToTop}`}>
                    <Monogram text={profile.monogram} />
                    <span className="hidden text-[0.95rem] font-bold text-white sm:inline">{profile.name}</span>
                </a>

                <nav aria-label={ui.navPrimary} className="hidden items-center gap-1 rounded-full border border-line bg-white/[0.03] p-1 lg:flex">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={sectionHref(l.href)}
                            aria-current={onHome && active === l.href ? 'true' : undefined}
                            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                                onHome && active === l.href ? 'bg-white/10 text-white' : 'text-muted hover:text-white'
                            }`}
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-1 sm:gap-2">
                    <LanguageSwitcher className="hidden sm:block" />
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hidden h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-white sm:flex">
                        <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hidden h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-white sm:flex">
                        <Github className="h-5 w-5" />
                    </a>
                    <a href="#contact" className="btn-primary ml-1 hidden px-5 py-2.5 sm:inline-flex">
                        {ui.contactMe}
                    </a>
                    <button
                        type="button"
                        className="rounded-lg p-2 text-white lg:hidden"
                        onClick={(e) => {
                            openedByKeyboard.current = e.detail === 0;
                            setOpen((v) => !v);
                        }}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? ui.closeMenu : ui.openMenu}
                    >
                        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {open && (
                <nav
                    id="mobile-menu"
                    aria-label={ui.navMobile}
                    className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-page overflow-y-auto overscroll-contain rounded-2xl border border-line bg-canvas/95 p-3 backdrop-blur-xl lg:hidden"
                >
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={sectionHref(l.href)}
                            onClick={() => setOpen(false)}
                            className={`block rounded-xl px-4 py-3 text-lg font-bold ${onHome && active === l.href ? 'bg-white/[0.06] text-white' : 'text-slate-300'}`}
                        >
                            {l.label}
                        </a>
                    ))}
                    <LanguageSwitcher variant="list" className="mt-2 sm:hidden" onPick={() => setOpen(false)} />
                    <div className="mt-2 grid grid-cols-2 gap-2">
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                            <Linkedin className="h-4 w-4" /> LinkedIn
                        </a>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">
                            <Github className="h-4 w-4" /> GitHub
                        </a>
                    </div>
                    <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full sm:hidden">
                        {ui.contactMe}
                    </a>
                </nav>
            )}
        </header>
    );
}
