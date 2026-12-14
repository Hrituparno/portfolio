import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { profile, projects } from '../lib/content';

export default function Hero() {
    const fade = (delay) => ({
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, delay },
    });

    const liveCount = projects.filter((p) => p.demoUrl).length;

    return (
        <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
            <div className="backdrop-glow pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="backdrop-grid pointer-events-none absolute inset-0" aria-hidden="true" />

            <div className="container-page relative">
                <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    Open to Applied AI / GenAI engineering roles
                </motion.p>

                <motion.h1 {...fade(0.08)} className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.08] sm:text-6xl lg:text-7xl">
                    I turn AI research into <span className="text-accent">products people can use.</span>
                </motion.h1>

                <motion.p {...fade(0.16)} className="mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl">
                    I’m {profile.name.split(' ')[0]}, an applied AI engineer. I build LLM pipelines, agentic workflows
                    and NLP systems, and ship them end to end. Currently {profile.currently}.
                </motion.p>

                <motion.div {...fade(0.24)} className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <a href="#projects" className="btn-primary group">
                        See my work
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <a href="#contact" className="btn-ghost">
                        <Mail className="h-4 w-4" />
                        Get in touch
                    </a>
                    {profile.resumeUrl && (
                        <a href={profile.resumeUrl} className="btn-ghost" download>
                            <Download className="h-4 w-4" />
                            Résumé
                        </a>
                    )}
                </motion.div>

                <motion.dl {...fade(0.32)} className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/[0.07] pt-8 sm:grid-cols-3">
                    <div>
                        <dt className="text-sm text-slate-500">Shipped</dt>
                        <dd className="mt-1 font-display text-lg text-white">{liveCount} live AI apps</dd>
                    </div>
                    <div>
                        <dt className="text-sm text-slate-500">Background</dt>
                        <dd className="mt-1 font-display text-lg text-white">M.Tech, Computer Science</dd>
                    </div>
                    <div>
                        <dt className="text-sm text-slate-500">Day job</dt>
                        <dd className="mt-1 font-display text-lg text-white">Mentoring future engineers</dd>
                    </div>
                </motion.dl>
            </div>
        </section>
    );
}
