import { useState } from 'react';
import Reveal, { SectionHeader } from './Reveal';
import { about, profile } from '../lib/content';

export default function About() {
    const [photoOk, setPhotoOk] = useState(true);
    const initials = profile.name.split(' ').map((n) => n[0]).join('');

    return (
        <section id="about" className="section border-t border-white/[0.05]">
            <div className="container-page">
                <SectionHeader eyebrow="About" title="Engineer first, teacher on the side" />

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[18rem_1fr] lg:gap-16">
                    <Reveal>
                        <div className="mx-auto aspect-[4/5] w-56 overflow-hidden rounded-2xl border border-white/10 bg-ink-800 sm:w-64 lg:mx-0 lg:w-full">
                            {photoOk ? (
                                <img
                                    src={profile.photo}
                                    alt={`Portrait of ${profile.name}`}
                                    className="h-full w-full object-cover"
                                    loading="lazy"
                                    onError={() => setPhotoOk(false)}
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center font-display text-5xl text-slate-500">{initials}</div>
                            )}
                        </div>
                    </Reveal>

                    <div>
                        <Reveal className="space-y-5 text-lg leading-relaxed text-slate-300">
                            {about.paragraphs.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                        </Reveal>

                        <Reveal delay={0.1} className="mt-10">
                            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">What I focus on</h3>
                            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {about.focus.map((f) => (
                                    <li key={f} className="rounded-xl border border-white/[0.07] bg-ink-900/70 px-4 py-3 text-sm text-slate-200">
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
