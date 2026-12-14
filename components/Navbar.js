import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../lib/content';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('');

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 12);
            if (window.scrollY < 300) setActive('');
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Mark the section currently in view
    useEffect(() => {
        const els = navLinks.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean);
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
            { rootMargin: '-40% 0px -55% 0px' }
        );
        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && setOpen(false);
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = open ? 'hidden' : '';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
                scrolled || open ? 'border-b border-rule bg-paper/90 backdrop-blur-md' : 'border-b border-transparent'
            }`}
        >
            <div className="page flex h-16 items-center justify-between">
                <a href="#top" onClick={() => setOpen(false)} className="font-display text-[1.05rem] font-bold tracking-[-0.01em] text-ink">
                    {profile.name}
                </a>

                <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
                    {navLinks.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            aria-current={active === l.href ? 'true' : undefined}
                            className={`font-display text-[0.95rem] font-medium underline-offset-[6px] transition-colors ${
                                active === l.href
                                    ? 'text-ink underline decoration-marker decoration-[3px]'
                                    : 'text-muted hover:text-ink'
                            }`}
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <button
                    type="button"
                    className="-mr-2 rounded-md p-2 text-ink md:hidden"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                >
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {open && (
                <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-4rem)] bg-paper md:hidden">
                    <ul className="page pt-4">
                        {navLinks.map((l) => (
                            <li key={l.href} className="border-b border-rule">
                                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-3xl font-bold text-ink">
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    );
}
