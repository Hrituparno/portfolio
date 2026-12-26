import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';

const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Runs the callback once, the first time the element scrolls into view.
function useInViewOnce(ref, onEnter, margin = '0px 0px -12% 0px') {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (!('IntersectionObserver' in window)) {
            onEnter();
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    onEnter();
                    io.disconnect();
                }
            },
            { rootMargin: margin }
        );
        io.observe(el);
        return () => io.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}

// Fade-up entrance on scroll. `delay` is in ms, for staggering items in a grid.
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);
    useInViewOnce(ref, () => setShown(true));
    return (
        <Tag ref={ref} className={`reveal ${shown ? 'is-in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
            {children}
        </Tag>
    );
}

// Number that counts up from 0 the first time it scrolls into view.
// The real value is rendered on the server, so it is correct without JavaScript.
export function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1600, className = '' }) {
    const ref = useRef(null);
    const { locale = 'en' } = useRouter();
    const [display, setDisplay] = useState(value);
    const fmt = (n) => new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

    const settled = useRef(false);

    // Numbers already on screen when the page opens keep their final value (no 0-flash);
    // numbers further down count up when scrolled into view.
    useEffect(() => {
        const r = ref.current?.getBoundingClientRect();
        const onScreen = r && r.top < window.innerHeight && r.bottom > 0;
        if (onScreen || prefersReducedMotion()) settled.current = true;
        else setDisplay(0);
    }, []);

    useInViewOnce(ref, () => {
        if (settled.current) return setDisplay(value);
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(value * eased);
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });

    return (
        <span ref={ref} className={`tabular-nums ${className}`}>
            <span className="sr-only">{`${prefix}${fmt(value)}${suffix}`}</span>
            <span aria-hidden="true">
                {prefix}
                {fmt(display)}
                {suffix}
            </span>
        </span>
    );
}

export function SectionHeading({ kicker, title, lede, center = false }) {
    return (
        <Reveal className={`mb-12 sm:mb-14 ${center ? 'mx-auto max-w-3xl text-center' : ''}`}>
            <span className="kicker">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                {kicker}
            </span>
            <h2 className="h2">{title}</h2>
            {lede && <p className={`lede ${center ? 'mx-auto' : ''}`}>{lede}</p>}
        </Reveal>
    );
}

export function Monogram({ text, size = 'h-9 w-9 text-sm' }) {
    return (
        <span
            className={`inline-flex ${size} items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-indigo font-extrabold text-white shadow-[0_8px_24px_-8px_rgba(59,130,246,0.8)]`}
            aria-hidden="true"
        >
            {text}
        </span>
    );
}

// Treat "[YOUR_...]" values as not set yet, so links never point at a placeholder.
export const isSet = (v) => Boolean(v) && !/^\[.*\]$/.test(v);
