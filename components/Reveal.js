import { motion } from 'framer-motion';

// Gentle one-time fade-up as content scrolls into view.
// Reduced-motion users get a plain fade (MotionConfig in _app disables the movement).
export default function Reveal({ children, delay = 0, className = '' }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
            {children}
        </motion.div>
    );
}

export function SectionHeader({ eyebrow, title, lede }) {
    return (
        <Reveal className="mb-12 sm:mb-14">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title">{title}</h2>
            {lede && <p className="section-lede">{lede}</p>}
        </Reveal>
    );
}
