import { useState } from 'react';
import Section from './Section';
import { about, profile } from '../lib/content';

export default function About() {
    const [photoOk, setPhotoOk] = useState(true);

    return (
        <Section id="about" title="About">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12">
                <figure className="w-48 md:w-full">
                    {photoOk ? (
                        <img
                            src={profile.photo}
                            alt={`Portrait of ${profile.name}`}
                            className="aspect-[4/5] w-full rounded-sm object-cover mix-blend-multiply"
                            loading="lazy"
                            onError={() => setPhotoOk(false)}
                        />
                    ) : (
                        <div className="flex aspect-[4/5] w-full items-center justify-center rounded-sm bg-sheet font-display text-4xl font-bold text-muted">
                            HC
                        </div>
                    )}
                </figure>
                <div className="max-w-prose space-y-5 text-[1.15rem] leading-[1.75]">
                    {about.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
            </div>
        </Section>
    );
}
