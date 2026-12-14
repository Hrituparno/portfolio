import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../lib/content';

export default function Footer() {
    return (
        <footer className="border-t border-white/[0.06] py-10">
            <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
                <p className="text-sm text-slate-500">
                    © {new Date().getFullYear()} {profile.name}
                </p>
                <div className="flex items-center gap-2">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 text-slate-500 hover:text-white">
                        <Github className="h-5 w-5" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 text-slate-500 hover:text-white">
                        <Linkedin className="h-5 w-5" />
                    </a>
                    <a href={`mailto:${profile.email}`} aria-label="Email" className="p-2 text-slate-500 hover:text-white">
                        <Mail className="h-5 w-5" />
                    </a>
                    <a href="#top" className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-400 hover:text-white">
                        <ArrowUp className="h-3.5 w-3.5" /> Top
                    </a>
                </div>
            </div>
        </footer>
    );
}
