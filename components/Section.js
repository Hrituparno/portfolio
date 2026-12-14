// A page section laid out like a paper: heading and notes in the margin, content beside it.
export default function Section({ id, title, notes, children, className = '' }) {
    return (
        <section id={id} className={`border-t border-rule py-20 sm:py-24 ${className}`}>
            <div className="page margin-grid">
                <div className="lg:sticky lg:top-24 lg:self-start">
                    <h2 className="margin-head">{title}</h2>
                    {notes && <div className="note mt-3 max-w-xs">{notes}</div>}
                </div>
                <div className="min-w-0">{children}</div>
            </div>
        </section>
    );
}
