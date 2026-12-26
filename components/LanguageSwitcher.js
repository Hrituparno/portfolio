import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { languages, useContent } from '../lib/i18n';

import { rememberLanguage } from '../lib/i18n';

// Saves the choice in the browser (not a cookie) so returning visitors keep their language.
function remember(code) {
    rememberLanguage(code);
}

export default function LanguageSwitcher({ variant = 'menu', className = '', onPick }) {
    const { locale = 'en', asPath } = useRouter();
    const { ui } = useContent();
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const path = asPath.split('#')[0] || '/';

    useEffect(() => {
        if (!open) return;
        const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
        const esc = (e) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            ref.current?.querySelector('button')?.focus();
        };
        document.addEventListener('mousedown', close);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', close);
            document.removeEventListener('keydown', esc);
        };
    }, [open]);

    const pick = (code) => {
        remember(code);
        setOpen(false);
        onPick?.();
    };

    // Mobile menu: all languages as a row of buttons
    if (variant === 'list') {
        return (
            <div className={className}>
                <p className="mb-2 px-1 text-xs text-muted">{ui.language}</p>
                <div className="grid grid-cols-3 gap-2">
                    {languages.map((l) => (
                        <Link
                            key={l.code}
                            href={path}
                            locale={l.code}
                            lang={l.code}
                            hrefLang={l.code}
                            scroll={false}
                            onClick={() => pick(l.code)}
                            aria-current={l.code === locale ? 'true' : undefined}
                            className={`rounded-xl border px-3 py-2.5 text-center text-sm font-semibold ${
                                l.code === locale ? 'border-brand bg-brand/15 text-white' : 'border-line text-slate-300'
                            }`}
                        >
                            {l.label}
                        </Link>
                    ))}
                </div>
            </div>
        );
    }

    const current = languages.find((l) => l.code === locale) || languages[0];
    return (
        <div ref={ref} className={`relative ${className}`}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="language-list"
                aria-label={`${ui.language}: ${current.label}`}
                className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted transition-colors hover:bg-white/5 hover:text-white"
            >
                <Globe className="h-4 w-4" aria-hidden="true" />
                {current.short}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {open && (
                <ul id="language-list" className="absolute right-0 top-12 z-50 w-44 overflow-hidden rounded-xl border border-line bg-canvas/95 p-1 shadow-2xl backdrop-blur-xl">
                    {languages.map((l) => (
                        <li key={l.code}>
                            <Link
                                href={path}
                                locale={l.code}
                                lang={l.code}
                                hrefLang={l.code}
                                scroll={false}
                                onClick={() => pick(l.code)}
                                aria-current={l.code === locale ? 'true' : undefined}
                                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/[0.06] hover:text-white"
                            >
                                {l.label}
                                {l.code === locale && <Check className="h-4 w-4 text-brand-soft" aria-hidden="true" />}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
